"""Offline browser regression tests for the actual embedded plugin page.
Run: uv run --with playwright python -m unittest discover -s tests -v
ApiClient/Dashboard are fixtures; no real server, credentials or Telegram calls.
"""
import json
import os
from pathlib import Path
import unittest

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / 'Jellyfin.Plugin.TelegramNotifier/Configuration/Web'
CHROME = os.environ.get('TEST_CHROME')
if not CHROME and os.name == 'nt':
    CHROME = str(Path(os.environ['LOCALAPPDATA']) / 'hermes/tools/chromium-1254/chrome-win64/chrome.exe')
HOST_CSS = '''
body { margin:0; padding:24px; font:16px/1.5 system-ui,sans-serif; background:#101114; color:#e5e7eb; }
.content-primary { max-width:1100px; margin:auto; }
input:not([type=checkbox]), select, textarea { display:block; width:100%; box-sizing:border-box; padding:12px; border:1px solid #69717d; border-radius:5px; background:transparent; color:inherit; font:inherit; }
label.inputLabel, label.selectLabel { display:block; margin-bottom:8px; }
button { font:inherit; cursor:pointer; color:inherit; padding:10px 16px; background:#292c32; border:1px solid #69717d; border-radius:5px; }
a { color:#6ac9ee; } .inputContainer,.checkboxContainer { margin-bottom:22px; } .fieldDescription { font-size:14px; opacity:.75; margin-top:8px; }
.raised { background:#167ba1; color:white; } input[type=checkbox] { width:18px; height:18px; accent-color:#00a4dc; vertical-align:middle; }
'''


class SettingsUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch(executable_path=CHROME, headless=True)

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()

    def setUp(self):
        self.page = self.browser.new_page(viewport={'width':1280,'height':960},locale='en-US')
        self.errors = []
        self.page.on('pageerror', lambda e: self.errors.append(str(e)))
        self.page.route('**/*', lambda route: route.abort())
        html='<style>'+HOST_CSS+'</style>'+WEB.joinpath('configPage.html').read_text(encoding='utf-8')
        self.page.route('http://fixture.local/', lambda route: route.fulfill(body=html,content_type='text/html; charset=utf-8'))
        self.page.goto('http://fixture.local/')
        self.page.evaluate('''() => {
            window.saved=[]; window.apiCalls=[];
            window.config={EnablePlugin:true,ServerUrl:'jellyfin.example:8096',ServerDisplayUrl:'https://jellyfin.example',ProxyEnabled:true,ProxyHost:'proxy.example',ProxyPort:8080,ProxyUsername:'fixture',ProxyPassword:'fixture-only',UserConfigurations:[{UserId:'alice',UserName:'Alice',BotToken:'fixture-token',ChatId:'100',ThreadId:'',EnableUser:true,SilentNotification:false,DoNotMentionOwnActivities:false,KeepSerieImage:true}]};
            window.ApiClient={getUsers:async()=>[{Id:'alice',Name:'Alice'},{Id:'bob',Name:'Bob'}],getPluginConfiguration:async()=>structuredClone(window.config),updatePluginConfiguration:async(id,c)=>{window.saved.push(structuredClone(c));window.config=structuredClone(c);return {};}};
            window.Dashboard={showLoadingMsg(){},hideLoadingMsg(){},processPluginConfigurationUpdateResult(){}};
            window.fetch=async(url)=>{window.apiCalls.push(String(url));return {ok:true};};
        }''')
        script = WEB.joinpath('configPage.js').read_text(encoding='utf-8').replace('export default function (view)', 'window.initPlugin = function (view)', 1)
        self.page.add_script_tag(content=script)
        self.page.evaluate("initPlugin(document.querySelector('#TelegramNotifierConfigPage')); document.querySelector('#TelegramNotifierConfigPage').dispatchEvent(new Event('viewshow'))")
        self.page.wait_for_function("document.querySelector('[data-name=notificationTypeValue]') !== null")

    def tearDown(self):
        self.page.close()

    def test_language_switch_preserves_drafts_and_persists(self):
        selector=self.page.locator('#tn-language')
        self.assertEqual(selector.count(),1,'Language selector is missing')
        self.page.get_by_role('tab',name='Telegram',exact=True).click()
        self.page.locator('#ChatId').fill('unsaved-destination')
        self.page.get_by_role('tab',name='Notifications',exact=True).click()
        event=self.page.locator('[data-event="AuthenticationSuccess"]')
        event.locator('.edit-template-button').click()
        event.locator('textarea').fill('自定义 {eventArgs.Argument.User.Name}')
        selector.select_option('zh-CN')
        self.assertEqual(self.page.get_by_role('tab',name='通知规则',exact=True).get_attribute('aria-selected'),'true')
        self.assertEqual(self.page.locator('[data-notification-group="library"] h3').inner_text(),'媒体库')
        self.assertEqual(event.locator('[data-name=notificationTypeName]').inner_text(),'登录成功')
        self.assertEqual(event.locator('textarea').input_value(),'自定义 {eventArgs.Argument.User.Name}')
        self.assertTrue(event.locator('textarea').is_visible())
        self.assertEqual(self.page.locator('#ChatId').input_value(),'unsaved-destination')
        self.assertEqual(self.page.evaluate('saved.length'),0)
        self.assertEqual(self.page.locator('#TelegramNotifierConfigPage').get_attribute('lang'),'zh-CN')
        self.assertEqual(self.page.evaluate("localStorage.getItem('telegramNotifier.uiLanguage')"),'zh-CN')
        selector.select_option('en')
        self.assertEqual(event.locator('[data-name=notificationTypeName]').inner_text(),'Authentication Success')
        self.assertEqual(event.locator('textarea').input_value(),'自定义 {eventArgs.Argument.User.Name}')
        selector.select_option('zh-CN')
        # Recreate the page/controller at the same origin, as a new visit would.
        self.page.reload()
        script=WEB.joinpath('configPage.js').read_text(encoding='utf-8').replace('export default function (view)','window.initPlugin = function (view)',1)
        self.page.add_script_tag(content=script)
        self.page.evaluate("initPlugin(document.querySelector('#TelegramNotifierConfigPage'))")
        self.assertEqual(self.page.get_by_role('tab',name='基础设置',exact=True).count(),1)
        self.assertEqual(self.page.locator('#tn-language').input_value(),'zh-CN')
        self.assertFalse(self.errors,self.errors)

    def test_language_fallback_when_preference_storage_is_unavailable(self):
        self.page.reload()
        self.page.evaluate("() => {Object.defineProperty(navigator,'language',{value:'zh-TW',configurable:true}); Storage.prototype.getItem=function(){throw new Error('blocked')}; Storage.prototype.setItem=function(){throw new Error('blocked')};}")
        script=WEB.joinpath('configPage.js').read_text(encoding='utf-8').replace('export default function (view)','window.initPlugin = function (view)',1)
        self.page.add_script_tag(content=script)
        self.page.evaluate("initPlugin(document.querySelector('#TelegramNotifierConfigPage'))")
        self.assertEqual(self.page.get_by_role('tab',name='基础设置',exact=True).count(),1)
        self.page.get_by_label('中文 / English',exact=True).select_option('en')
        self.assertEqual(self.page.get_by_role('tab',name='General',exact=True).count(),1)
        self.assertFalse(self.errors,self.errors)

    def test_translated_event_controls_save_and_remain_responsive(self):
        self.page.locator('#tn-language').select_option('zh-CN')
        for width in (390,768,1280):
            self.page.set_viewport_size({'width':width,'height':900})
            for tab in self.page.get_by_role('tab').all():
                tab.click()
                self.assertTrue(self.page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'),width)
        untranslated=self.page.locator('[data-i18n]').evaluate_all("els=>els.filter(e=>e.dataset.i18n!=='Telegram' && e.textContent===e.dataset.i18n).map(e=>e.dataset.i18n)")
        self.assertEqual(untranslated,[])
        self.page.get_by_role('button',name='保存设置',exact=True).click()
        self.page.wait_for_function('saved.length === 1')
        self.assertEqual(self.page.evaluate('saved[0].UserConfigurations[0].UserId'),'alice')
        self.assertEqual(self.page.evaluate('saved[0].ProxyHost'),'proxy.example')
        self.assertFalse(self.errors,self.errors)

    def test_function_tabs_preserve_unsaved_fields_and_keyboard_selection(self):
        tabs=self.page.get_by_role('tab')
        self.assertEqual(tabs.count(),4,'Settings need four functional tabs')
        self.page.get_by_role('tab',name='Telegram',exact=True).click()
        self.page.locator('#ChatId').fill('edited-chat')
        self.page.get_by_role('tab',name='Proxy',exact=True).click()
        self.page.get_by_role('tab',name='Telegram',exact=True).click()
        self.assertEqual(self.page.locator('#ChatId').input_value(),'edited-chat')
        self.page.get_by_role('tab',name='General',exact=True).focus()
        self.page.keyboard.press('ArrowRight')
        self.assertEqual(self.page.get_by_role('tab',name='Proxy',exact=True).get_attribute('aria-selected'),'true')
        self.page.keyboard.press('End')
        self.assertEqual(self.page.get_by_role('tab',name='Notifications',exact=True).get_attribute('aria-selected'),'true')
        self.assertEqual(self.page.locator('[role=tabpanel]:visible').count(),1)
        self.assertFalse(self.errors,self.errors)

    def test_repeat_viewshow_binds_once_and_test_button_does_not_submit(self):
        self.page.evaluate("document.querySelector('#TelegramNotifierConfigPage').dispatchEvent(new Event('viewshow'))")
        self.page.wait_for_timeout(100)
        self.page.get_by_role('tab',name='Telegram',exact=True).click()
        self.page.get_by_role('button',name='Test bot configuration',exact=True).click()
        self.page.wait_for_function('apiCalls.length === 1')
        self.assertEqual(self.page.evaluate('saved.length'),1)
        self.page.get_by_role('tab',name='Notifications',exact=True).click()
        event=self.page.locator('[data-event="AuthenticationSuccess"]')
        event.locator('.edit-template-button').click()
        self.assertTrue(event.locator('textarea').is_visible())
        self.assertEqual(self.page.evaluate('saved.length'),1)

    def test_new_user_keeps_global_proxy_settings(self):
        self.page.get_by_label('User to configure',exact=True).select_option('bob')
        self.page.wait_for_timeout(100)
        self.assertEqual(self.page.locator('#ProxyHost').input_value(),'proxy.example')
        self.assertTrue(self.page.locator('#ProxyEnabled').is_checked())
        self.page.get_by_role('button',name='Save settings',exact=True).click()
        self.page.wait_for_function('saved.length === 1')
        self.assertEqual(self.page.evaluate('saved[0].ProxyHost'),'proxy.example')
        self.assertEqual(self.page.evaluate('saved[0].UserConfigurations.length'),2)

    def test_responsive_layout_and_all_field_ids_preserved(self):
        for width in (390,768,1280):
            for theme in ('dark','light'):
                self.page.evaluate("theme => {document.body.style.background=theme==='dark'?'#101114':'#fff';document.body.style.color=theme==='dark'?'#e5e7eb':'#202124';}",theme)
                self.page.get_by_role('tab',name='Proxy',exact=True).click()
                self.page.set_viewport_size({'width':width,'height':900})
                self.assertTrue(self.page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1'),(width,theme))
            self.page.set_viewport_size({'width':width,'height':900})
            for name in ('General','Proxy','Telegram','Notifications'):
                self.page.get_by_role('tab',name=name,exact=True).click()
                self.assertTrue(self.page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1'),(width,name))
            self.page.get_by_role('tab',name='General',exact=True).click()
            columns=self.page.locator('#tn-panel-general .tn-grid').evaluate('(el)=>getComputedStyle(el).gridTemplateColumns.split(" ").length')
            self.assertEqual(columns,1 if width<=760 else 2)
        for id in ('EnablePlugin','ServerUrl','ServerDisplayUrl','userToConfigure','ProxyEnabled','ProxyHost','ProxyPort','ProxyUsername','ProxyPassword','BotToken','ChatId','ThreadId','EnableUser','SilentNotification','DoNotMentionOwnActivities','KeepSerieImage','saveButton','testButton'):
            self.assertEqual(self.page.locator('#'+id).count(),1,id)
        self.assertFalse(self.errors,self.errors)

    def test_notification_groups_keep_templates_and_save_all_sections(self):
        self.page.get_by_role('tab',name='Notifications',exact=True).click()
        self.assertEqual(self.page.locator('[data-notification-group]').count(),4)
        self.assertEqual(self.page.locator('[data-name=notificationTypeValue]').count(),23)
        before=self.page.evaluate('saved.length')
        event=self.page.locator('[data-event="AuthenticationSuccess"]')
        event.locator('.edit-template-button').click()
        editor=event.locator('textarea')
        editor.fill('Custom {eventArgs.Argument.User.Name}')
        self.assertEqual(self.page.evaluate('saved.length'),before,'Editing must not submit the form')
        self.page.get_by_role('tab',name='Telegram',exact=True).click()
        self.page.locator('#ChatId').fill('changed-chat')
        self.page.get_by_role('tab',name='General',exact=True).click()
        self.page.get_by_role('button',name='Save settings',exact=True).click()
        self.page.wait_for_function('saved.length === 1')
        saved=self.page.evaluate('saved[0]')
        self.assertEqual(saved['UserConfigurations'][0]['ChatId'],'changed-chat')
        self.assertEqual(saved['UserConfigurations'][0]['AuthenticationSuccessStringMessage'],'Custom {eventArgs.Argument.User.Name}')
        self.assertEqual(saved['ProxyHost'],'proxy.example')
        self.assertFalse(self.errors,self.errors)


if __name__ == '__main__':
    unittest.main()
