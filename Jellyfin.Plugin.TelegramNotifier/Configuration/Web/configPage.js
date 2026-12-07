export default function (view) {

    const translations = {
    "Telegram Notifier": "Telegram 通知",
    "Connection, delivery and event rules — organized by function.": "按功能管理连接、消息发送和通知规则。",
    "Setup guide ↗": "设置指南 ↗",
    "User to configure": "配置用户",
    "Select the user you want to configure.": "选择需要配置通知的用户。",
    "Enable Plugin": "启用插件",
    "General": "基础设置",
    "Proxy": "代理",
    "Telegram": "Telegram",
    "Notifications": "通知规则",
    "Server connection": "服务器连接",
    "Server URL": "服务器地址",
    "Insert the url of the jellyfin server (ex: localhost:8096, 192.168.1.2:8096, jellyfin.myDomain.com, ...)": "填写 Jellyfin 服务器地址，例如 localhost:8096、192.168.1.2:8096 或 jellyfin.myDomain.com。",
    "Warning: Do not include http/https. This parameter is only used to find image metadata. If a notification type doesn't work, you can check the logs to see if the image URL is correct.": "注意：不要包含 http/https。该地址仅用于获取图片元数据；通知图片异常时，可在日志中检查图片地址是否正确。",
    "Server Display URL (Optional)": "通知展示地址（可选）",
    "Insert an alternative server URL to display in notifications (ex: https://jellyfin.myDomain.com, https://my-jellyfin.local:8096, ...). If set, this will be used in {server.Url} placeholders instead of the Server URL above. You may include the http/https protocol; if omitted, http:// will be automatically added. This is useful if your server is behind a reverse proxy.": "通知中显示的服务器地址，例如 https://jellyfin.myDomain.com。填写后将替代上述服务器地址用于 {server.Url} 占位符。可以包含 http/https；省略时自动添加 http://，适合反向代理场景。",
    "Configuration scope": "设置作用范围",
    "Server URLs and proxy settings apply to all users.": "服务器地址与代理设置对所有用户生效。",
    "Bot credentials and notification preferences apply only to the selected user above.": "机器人凭据和通知偏好仅对上方选择的用户生效。",
    "Switch sections freely: changes stay on this page until you save. Save before changing the selected user.": "切换功能页签不会丢失当前内容。切换用户前请先保存。",
    "Proxy connection": "代理连接",
    "Enable Proxy": "启用代理",
    "Enable HTTP proxy support for Telegram API requests and image downloads.": "通过 HTTP 代理发送 Telegram API 请求和下载图片。",
    "Proxy Host": "代理主机",
    "The hostname or IP address of the HTTP proxy server (for example: proxy.example.com or 127.0.0.1).": "HTTP 代理的主机名或 IP 地址，例如 proxy.example.com 或 127.0.0.1。",
    "Proxy Port": "代理端口",
    "The port number of the proxy server (for example: 8080).": "代理服务器端口，例如 8080。",
    "Authentication & compatibility": "认证与兼容性",
    "Proxy Username": "代理用户名",
    "Optional username if your proxy requires authentication.": "可选：代理需要认证时填写用户名。",
    "Proxy Password": "代理密码",
    "Optional password if your proxy requires authentication.": "可选：代理需要认证时填写密码。",
    "This proxy configuration supports HTTP/HTTPS proxies only. If you need to use a SOCKS5 proxy (for example: socks5://127.0.0.1:9050), you must use a SOCKS5 to HTTP proxy converter such as Privoxy and configure the HTTP proxy address here.": "仅支持 HTTP/HTTPS 代理。如需使用 SOCKS5（例如 socks5://127.0.0.1:9050），请先使用 Privoxy 等工具转换为 HTTP 代理，再填写转换后的地址。",
    "Bot & destination": "机器人与接收目标",
    "Bot token": "机器人 Token",
    "Insert the telegram bot token here.": "填写 Telegram 机器人的 Token。",
    "Chat ID": "聊天 ID",
    "Insert the telegram chat id here.": "填写接收消息的 Telegram 聊天 ID。",
    "Thread ID": "话题 ID",
    "Insert the thread id if you use a group using topics/threads. Otherwise let it blank.": "群组启用话题时填写对应的话题 ID，否则留空。",
    "Send a test message": "发送测试消息",
    "Save these settings and send a test notification to the selected user’s destination.": "保存当前设置，并向所选用户的接收目标发送测试通知。",
    "Test bot configuration": "测试机器人配置",
    "Testing saves the entire form, including changes in other sections.": "测试会保存整个表单，包括其他页签中的修改。",
    "Delivery preferences": "发送偏好",
    "Enable notifications for this user": "启用此用户的通知",
    "Silent notifications for this user": "静默发送通知",
    "Do not notify user's own activities": "不通知用户自己的活动",
    "Keep series image instead of episode image for episode notifications": "剧集通知使用剧集海报，而不是单集图片",
    "Notification events & message templates": "通知事件与消息模板",
    "Choose events below. Expand Edit template to personalize the message; keep {placeholders} unchanged.": "选择需要通知的事件。点击“编辑模板”自定义内容，请保持 {placeholders} 占位符不变。",
    "Message placeholder guide ↗": "消息占位符指南 ↗",
    "Edit template": "编辑模板",
    "Reset template": "重置模板",
    "Save applies changes in every section to the selected user.": "保存将应用所有页签的修改。",
    "Save settings": "保存设置",
    "Media library": "媒体库",
    "Playback": "播放",
    "Users & sessions": "用户与会话",
    "System & plugins": "系统与插件",
    "Item Added": "媒体入库",
    "Item Deleted": "媒体删除",
    "Playback Start": "开始播放",
    "Playback Progress (recommended: disabled)": "播放进度（建议关闭）",
    "Playback Stop": "停止播放",
    "Subtitle Download Failure": "字幕下载失败",
    "Authentication Failure": "登录失败",
    "Authentication Success": "登录成功",
    "Session Start": "会话开始",
    "Pending Restart": "等待重启",
    "Task Completed": "任务完成",
    "Plugin Installation Cancelled": "插件安装取消",
    "Plugin Installation Failed": "插件安装失败",
    "Plugin Installed": "插件已安装",
    "Plugin Installing": "插件安装中",
    "Plugin Uninstalled": "插件已卸载",
    "Plugin Updated": "插件已更新",
    "User Created": "用户创建",
    "User Deleted": "用户删除",
    "User Locked Out": "用户锁定",
    "User Password Changed": "用户密码变更",
    "User Updated": "用户更新",
    "User Data Saved": "用户数据保存",
    "Movies": "电影",
    "Series": "剧集",
    "Seasons": "季",
    "Episodes": "单集",
    "Albums": "专辑",
    "Songs": "歌曲",
    "Books": "图书",
    "Test passed": "测试成功",
    "Test failed": "测试失败",
    "Configuration sections": "设置分类"
};
    const languageKey = 'telegramNotifier.uiLanguage';
    let language = navigator.language.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en';
    try {
        const stored = localStorage.getItem(languageKey);
        if (stored === 'zh-CN' || stored === 'en') language = stored;
    } catch (_) { /* Storage may be disabled; switching still works in memory. */ }
    function t(english) {
        return language === 'zh-CN' ? (translations[english] || english) : english;
    }
    function applyLanguage() {
        view.lang = language;
        view.querySelector('#tn-language').value = language;
        // Only marked UI labels are translated; input values and templates are untouched.
        view.querySelectorAll('[data-i18n]').forEach(function (element) {
            element.textContent = t(element.dataset.i18n);
        });
        view.querySelector('[role="tablist"]').setAttribute('aria-label', t('Configuration sections'));
    }
    view.querySelector('#tn-language').addEventListener('change', function (event) {
        language = event.target.value === 'zh-CN' ? 'zh-CN' : 'en';
        try { localStorage.setItem(languageKey, language); } catch (_) { /* Optional preference storage. */ }
        applyLanguage();
    });
    applyLanguage();


    // Keep panels mounted so changing sections never resets unsaved values.
    const tabs = Array.from(view.querySelectorAll('[role="tab"]'));
    function selectTab(tab, focus) {
        tabs.forEach(function (item) {
            const active = item === tab;
            item.setAttribute('aria-selected', String(active));
            item.tabIndex = active ? 0 : -1;
            view.querySelector('#tn-panel-' + item.dataset.panel).hidden = !active;
        });
        if (focus) tab.focus();
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () { selectTab(tab, false); });
        tab.addEventListener('keydown', function (event) {
            let next;
            if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
            if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
            if (event.key === 'Home') next = 0;
            if (event.key === 'End') next = tabs.length - 1;
            if (next !== undefined) {
                event.preventDefault();
                selectTab(tabs[next], true);
            }
        });
    });


    const TelegramNotifierConfig = {
        pluginUniqueId: 'fd76211d-17e0-4a72-a23f-c6eeb1e48b3a',

        notificationType: {
            values: {
                "ItemAdded": ["Item Added", "Movies", "Series", "Seasons", "Episodes", "Albums", "Songs", "Books"],
                "ItemDeleted": ["Item Deleted", "Movies", "Series", "Seasons", "Episodes", "Albums", "Songs", "Books"],
                "PlaybackStart": ["Playback Start", "Movies", "Episodes"],
                "PlaybackProgress": ["Playback Progress (recommended: disabled)", "Movies", "Episodes"],
                "PlaybackStop": ["Playback Stop", "Movies", "Episodes"],
                "SubtitleDownloadFailure": "Subtitle Download Failure",
                "AuthenticationFailure": "Authentication Failure",
                "AuthenticationSuccess": "Authentication Success",
                "SessionStart": "Session Start",
                "PendingRestart": "Pending Restart",
                "TaskCompleted": "Task Completed",
                "PluginInstallationCancelled": "Plugin Installation Cancelled",
                "PluginInstallationFailed": "Plugin Installation Failed",
                "PluginInstalled": "Plugin Installed",
                "PluginInstalling": "Plugin Installing",
                "PluginUninstalled": "Plugin Uninstalled",
                "PluginUpdated": "Plugin Updated",
                "UserCreated": "User Created",
                "UserDeleted": "User Deleted",
                "UserLockedOut": "User Locked Out",
                "UserPasswordChanged": "User Password Changed",
                "UserUpdated": "User Updated",
                "UserDataSaved": "User Data Saved"
            },

            defaultMessages: {
                "ItemAddedMovies": "🎬 {item.Name} ({item.ProductionYear})\n      added to library\n\n📽 {item.Overview}",
                "ItemAddedSeries": "📺 [Serie] {serie.Name} ({item.ProductionYear}) added to library\n\n📽 {item.Overview}",
                "ItemAddedSeasons": "📺 {season.Series.Name} ({item.ProductionYear})\n      Season {seasonNumber} added to library\n\n📽 {item.Overview}",
                "ItemAddedEpisodes": "📺 {episode.Series.Name} ({item.ProductionYear})\n      S{eSeasonNumber} - E{episodeNumber}\n      '{item.Name}' added to library\n\n📽 {item.Overview}",
                "ItemAddedAlbums": "🎵 [Album] {album.Name} ({item.ProductionYear}) added to library",
                "ItemAddedSongs": "🎵 [Audio] {audio.Name} ({item.ProductionYear}) added to library",
                "ItemAddedBooks": "📖 [Book] {item.name} added to library\n\n🖋️ {item.Overview}",
                "ItemDeletedMovies": "🗑️🎬 {item.Name} ({item.ProductionYear})\n      removed from library\n\n📽 {item.Overview}",
                "ItemDeletedSeries": "🗑️📺 [Serie] {serie.Name} ({item.ProductionYear}) removed from library\n\n📽 {item.Overview}",
                "ItemDeletedSeasons": "🗑️📺 {season.Series.Name} ({item.ProductionYear})\n      Season {seasonNumber} removed from library\n\n📽 {item.Overview}",
                "ItemDeletedEpisodes": "🗑️📺 {episode.Series.Name} ({item.ProductionYear})\n      S{eSeasonNumber} - E{episodeNumber}\n      '{item.Name}' removed from library\n\n📽 {item.Overview}",
                "ItemDeletedAlbums": "🗑️🎵 [Album] {album.Name} ({item.ProductionYear}) removed from library",
                "ItemDeletedSongs": "🗑️🎵 [Audio] {audio.Name} ({item.ProductionYear}) removed from library",
                "ItemDeletedBooks": "🗑️📖 [Book] {item.name} removed from library\n\n🖋️ {item.Overview}",
                "AuthenticationFailure": "🔒 Authentication failure on {eventArgs.Argument.DeviceName} for user {eventArgs.Argument.Username}",
                "AuthenticationSuccess": "🔓 Authentication success for user {eventArgs.Argument.User.Name} on {eventArgs.Argument.SessionInfo.DeviceName}",
                "PendingRestart": "🔄 Jellyfin is pending a restart.",
                "PlaybackProgressMovies": "👤 {eventArgs.Users[0].Username} is still watching on {eventArgs.DeviceName}:\n🎬 {eventArgs.Item.Name} ({eventArgs.Item.ProductionYear})",
                "PlaybackProgressEpisodes": "👤 {eventArgs.Users[0].Username} is still watching on {eventArgs.DeviceName}:\n🎬 {eventArgs.Item.Series.Name} ({eventArgs.Item.ProductionYear})\n      S{playbackSeasonNumber} - E{playbackEpisodeNumber}\n      '{eventArgs.Item.Name}'",
                "PlaybackStartMovies": "👤 {eventArgs.Users[0].Username} is watching on {eventArgs.DeviceName} ({eventArgs.Session.PlayState.PlayMethod}):\n🎬 {eventArgs.Item.Name} ({eventArgs.Item.ProductionYear})\n📺 [{eventArgs.Item.MediaType}] {eventArgs.Item.Genres}\n🕒 {duration}\n📽 {eventArgs.Item.Overview}",
                "PlaybackStartEpisodes": "👤 {eventArgs.Users[0].Username} is watching on {eventArgs.DeviceName} ({eventArgs.Session.PlayState.PlayMethod}):\n🎬 {eventArgs.Item.Series.Name} ({eventArgs.Item.ProductionYear})\n      S{playbackSeasonNumber} - E{playbackEpisodeNumber}\n      '{eventArgs.Item.Name}'\n📺 [{eventArgs.Item.MediaType}] {eventArgs.Item.Series.Genres}\n🕒 {duration}\n📽 {eventArgs.Item.Overview}",
                "PlaybackStopMovies": "👤 {eventArgs.Users[0].Username} stopped watching:\n🎬 {eventArgs.Item.Name} ({eventArgs.Item.ProductionYear})",
                "PlaybackStopEpisodes": "👤 {eventArgs.Users[0].Username} stopped watching:\n🎬 {eventArgs.Item.Series.Name} ({eventArgs.Item.ProductionYear})\n      S{playbackSeasonNumber} - E{playbackEpisodeNumber}\n      '{eventArgs.Item.Name}'",
                "PluginInstallationCancelled": "🔴 {eventArgs.Argument.Name} plugin installation cancelled (version {eventArgs.Argument.Version}):",
                "PluginInstallationFailed": "🔴 {eventArgs.InstallationInfo} plugin installation failed (version {eventArgs.VersionInfo}):\n{eventArgs.Exception}",
                "PluginInstalled": "🚧 {eventArgs.Argument.Name} plugin installed (version {eventArgs.Argument.Version})\n\nYou may need to restart your server.",
                "PluginInstalling": "🚧 {eventArgs.Argument.Name} plugin is installing (version {eventArgs.Argument.Version})",
                "PluginUninstalled": "🚧 {eventArgs.Argument.Name} plugin uninstalled",
                "PluginUpdated": "🚧 {eventArgs.Argument.Name} plugin updated to version {eventArgs.Argument.Version}:🗒️ {eventArgs.Argument.Changelog}\n\nYou may need to restart Jellyfin to apply the changes.",
                "SessionStart": "👤 {eventArgs.Argument.UserName} has started a session on:\n💻 {eventArgs.Argument.Client} ({eventArgs.Argument.DeviceName})\n",
                "SubtitleDownloadFailure": "🚫 Subtitle download failed for {eventArgs.Item.Name}",
                "TaskCompleted": "🧰 Task {eventArgs.Task.Name} completed: {eventArgs.Task.CurrentProgress}%\n🗒️ ({eventArgs.Task.Category}) {eventArgs.Task.Description}",
                "UserCreated": "👤 User {eventArgs.Argument.Username} created.",
                "UserDeleted": "🗑️ User {eventArgs.Argument.Username} deleted.",
                "UserLockedOut": "👤🔒 User {eventArgs.Argument.Username} locked out",
                "UserPasswordChanged": "👤 User {eventArgs.Argument.Username} changed his password.",
                "UserUpdated": "👤 User {eventArgs.Argument.Username} has been updated",
                "UserDataSaved": "👤 User {eventArgs.Argument.Username} data saved."
            },

            loadNotificationTypes: function (userConfig) {
                const temp = document.querySelector("#template-notification-type");
                const temp_without_textarea = document.querySelector("#template-notification-type-without-textarea");
                const subtemp = document.querySelector("#template-notification-subtype");
                const container = document.querySelector("[data-name=notificationTypeContainer]");
                container.innerHTML = '';
                const groups = [
                    ['library', 'Media library', ['ItemAdded', 'ItemDeleted']],
                    ['playback', 'Playback', ['PlaybackStart', 'PlaybackProgress', 'PlaybackStop']],
                    ['users', 'Users & sessions', ['AuthenticationFailure', 'AuthenticationSuccess', 'SessionStart', 'UserCreated', 'UserDeleted', 'UserLockedOut', 'UserPasswordChanged', 'UserUpdated', 'UserDataSaved']],
                    ['system', 'System & plugins', ['SubtitleDownloadFailure', 'PendingRestart', 'TaskCompleted', 'PluginInstallationCancelled', 'PluginInstallationFailed', 'PluginInstalled', 'PluginInstalling', 'PluginUninstalled', 'PluginUpdated']]
                ];
                const groupContainers = {};
                groups.forEach(function (group) {
                    const section = document.createElement('section');
                    section.className = 'tn-section';
                    section.dataset.notificationGroup = group[0];
                    const heading = document.createElement('h3');
                    heading.dataset.i18n = group[1];
                    heading.textContent = t(group[1]);
                    section.appendChild(heading);
                    container.appendChild(section);
                    group[2].forEach(function (key) { groupContainers[key] = section; });
                });

                const notificationTypeKeys = Object.keys(TelegramNotifierConfig.notificationType.values).sort();
                for (const key of notificationTypeKeys) {
                    const eventContainer = document.createElement('div');
                    eventContainer.className = 'tn-event';
                    eventContainer.dataset.event = key;
                    groupContainers[key].appendChild(eventContainer);
                    let template = temp.cloneNode(true).content;
                    if (typeof TelegramNotifierConfig.notificationType.values[key] !== 'string') {
                        template = temp_without_textarea.cloneNode(true).content;
                    }
                    const name = template.querySelector("[data-name=notificationTypeName]");
                    const value = template.querySelector("[data-name=notificationTypeValue]");

                    if (typeof TelegramNotifierConfig.notificationType.values[key] !== 'string') {
                        name.dataset.i18n = TelegramNotifierConfig.notificationType.values[key][0];
                        name.textContent = t(name.dataset.i18n);
                    } else {
                        name.dataset.i18n = TelegramNotifierConfig.notificationType.values[key];
                        name.textContent = t(name.dataset.i18n);
                        const textarea = template.querySelector('[data-name="txtTemplate"]');
                        textarea.value = userConfig === null ? this.defaultMessages[key] : userConfig[key + 'StringMessage'];
                        textarea.dataset.value = key;
                    }
                    value.dataset.value = key;
                    if (userConfig === null) {
                        value.checked = false;
                    } else {
                        value.checked = userConfig[key] === true;
                    }
                    eventContainer.appendChild(template);

                    // Notification subtypes
                    if (typeof TelegramNotifierConfig.notificationType.values[key] !== 'string') {
                        for (const subtype of TelegramNotifierConfig.notificationType.values[key].slice(1)) {
                            template = subtemp.cloneNode(true).content;
                            const name = template.querySelector("[data-name=notificationSubtypeName]");
                            const value = template.querySelector("[data-name=notificationSubtypeValue]");
                            const textarea = template.querySelector('[data-name="txtTemplate"]');

                            name.dataset.i18n = subtype;
                            name.textContent = t(subtype);
                            const subkey = key + subtype.replace(/\s/g, '');
                            value.dataset.value = subkey;
                            textarea.dataset.value = subkey;
                            if (userConfig === null) {
                                value.checked = false;
                                textarea.value = this.defaultMessages[subkey];
                            } else {
                                value.checked = userConfig[subkey] === true;
                                textarea.value = userConfig[subkey + 'StringMessage'];
                            }
                            const subtypeContainer = document.createElement('div');
                            subtypeContainer.className = 'tn-subtypes';
                            subtypeContainer.appendChild(template);
                            eventContainer.appendChild(subtypeContainer);
                        }
                    }
                }
                applyLanguage();
            },

            saveNotificationTypes: function (userConfig) {
                const notificationTypeKeys = Object.keys(TelegramNotifierConfig.notificationType.values).sort();
                for (const key of notificationTypeKeys) {
                    userConfig[key] = document.querySelector(`[data-name=notificationTypeValue][data-value=${key}]`).checked;
                    if (typeof TelegramNotifierConfig.notificationType.values[key] === 'string') {
                        userConfig[key + 'StringMessage'] = document.querySelector(`[data-name=txtTemplate][data-value=${key}]`).value;
                    }

                    // Notification subtypes
                    if (typeof TelegramNotifierConfig.notificationType.values[key] !== 'string') {
                        for (const subtype of TelegramNotifierConfig.notificationType.values[key].slice(1)) {
                            const subkey = key + subtype.replace(/\s/g, '');
                            userConfig[subkey] = document.querySelector(`[data-name=notificationSubtypeValue][data-value=${subkey}]`).checked;
                            userConfig[subkey + 'StringMessage'] = document.querySelector(`[data-name=txtTemplate][data-value=${subkey}]`).value;
                        }
                    }
                }
            }
        },

        user: {
            loadUsers: async function () {
                const users = await window.ApiClient.getUsers();
                const selectElement = document.getElementById("userToConfigure");
                selectElement.innerHTML = '';
                for (const user of users) {
                    const option = document.createElement('option');
                    option.value = user.Id;
                    option.textContent = user.Name;
                    selectElement.appendChild(option);
                }
            },
            getSelectedUserId: function () {
                const userId = document.getElementById("userToConfigure").value;
                return userId;
            }
        },

        init: async function () {
            await this.user.loadUsers();
            this.loadConfig();

            document.getElementById('userToConfigure').addEventListener('change', this.loadConfig);
            document.getElementById('testButton').addEventListener('click', this.testBotConfig);
            document.getElementById('TelegramNotifierConfigForm').addEventListener('submit', this.saveConfig);

            view.addEventListener('click', function (event) {
                const button = event.target.closest('.edit-template-button');

                if (button) {
                    event.preventDefault();
                    const container = button.closest('div');
                    const resetButton = container.querySelector('.reset-template-button');
                    const textarea = container.querySelector('textarea[data-name="txtTemplate"]');

                    if (resetButton && textarea) {
                        resetButton.style.display = resetButton.style.display === 'none' ? 'block' : 'none';
                        textarea.style.display = textarea.style.display === 'none' ? 'block' : 'none';
                    }
                }
            });

            view.addEventListener('click', function (event) {
                const button = event.target.closest('.reset-template-button');

                if (button) {
                    event.preventDefault();
                    const container = button.closest('div');
                    const textarea = container.querySelector('textarea[data-name="txtTemplate"]');
                    const key = textarea.dataset.value;

                    if (textarea) {
                        textarea.value = TelegramNotifierConfig.notificationType.defaultMessages[key];
                    }
                }
            });

        },

        loadConfig: function () {
            Dashboard.showLoadingMsg();
            ApiClient.getPluginConfiguration(TelegramNotifierConfig.pluginUniqueId).then(function (config) {
                document.querySelector('#EnablePlugin').checked = config.EnablePlugin;
                const userConfig = config.UserConfigurations.find(x => x.UserId === TelegramNotifierConfig.user.getSelectedUserId());
                if (userConfig) {
                    document.querySelector('#ServerUrl').value = config.ServerUrl;
                    document.querySelector('#ServerDisplayUrl').value = config.ServerDisplayUrl || '';
                    document.querySelector('#ProxyEnabled').checked = config.ProxyEnabled;
                    document.querySelector('#ProxyHost').value = config.ProxyHost || '';
                    document.querySelector('#ProxyPort').value = config.ProxyPort || '';
                    document.querySelector('#ProxyUsername').value = config.ProxyUsername || '';
                    document.querySelector('#ProxyPassword').value = config.ProxyPassword || '';
                    document.querySelector('#BotToken').value = userConfig.BotToken;
                    document.querySelector('#ChatId').value = userConfig.ChatId;
                    document.querySelector('#ThreadId').value = userConfig.ThreadId;
                    document.querySelector('#EnableUser').checked = userConfig.EnableUser;
                    document.querySelector('#SilentNotification').checked = userConfig.SilentNotification;
                    document.querySelector('#DoNotMentionOwnActivities').checked = userConfig.DoNotMentionOwnActivities;
                    document.querySelector('#KeepSerieImage').checked = userConfig.KeepSerieImage;
                    TelegramNotifierConfig.notificationType.loadNotificationTypes(userConfig);
                } else {
                    document.querySelector('#ServerUrl').value = config.ServerUrl;
                    document.querySelector('#ServerDisplayUrl').value = config.ServerDisplayUrl || '';
                    document.querySelector('#ProxyEnabled').checked = config.ProxyEnabled;
                    document.querySelector('#ProxyHost').value = config.ProxyHost || '';
                    document.querySelector('#ProxyPort').value = config.ProxyPort || '';
                    document.querySelector('#ProxyUsername').value = config.ProxyUsername || '';
                    document.querySelector('#ProxyPassword').value = config.ProxyPassword || '';
                    document.querySelector('#BotToken').value = '';
                    document.querySelector('#ChatId').value = '';
                    document.querySelector('#ThreadId').value = '';
                    document.querySelector('#EnableUser').checked = false;
                    document.querySelector('#SilentNotification').checked = false;
                    document.querySelector('#DoNotMentionOwnActivities').checked = false;
                    document.querySelector('#KeepSerieImage').checked = false;
                    TelegramNotifierConfig.notificationType.loadNotificationTypes(null);
                }
                Dashboard.hideLoadingMsg();
            });
        },

        saveConfig: function (e = null) {
            if (e) {
                e.preventDefault();
            }
            return new Promise((resolve, reject) => {
                Dashboard.showLoadingMsg();
                ApiClient.getPluginConfiguration(TelegramNotifierConfig.pluginUniqueId).then(function (config) {
                    config.EnablePlugin = document.querySelector('#EnablePlugin').checked;
                    config.ServerUrl = document.querySelector('#ServerUrl').value;
                    config.ServerDisplayUrl = document.querySelector('#ServerDisplayUrl').value;
                    config.ProxyEnabled = document.querySelector('#ProxyEnabled').checked;
                    config.ProxyHost = document.querySelector('#ProxyHost').value;
                    config.ProxyPort = parseInt(document.querySelector('#ProxyPort').value) || 0;
                    config.ProxyUsername = document.querySelector('#ProxyUsername').value;
                    config.ProxyPassword = document.querySelector('#ProxyPassword').value;
                    const userConfig = config.UserConfigurations.find(x => x.UserId === TelegramNotifierConfig.user.getSelectedUserId());
                    if (userConfig) {
                        userConfig.BotToken = document.querySelector('#BotToken').value;
                        userConfig.ChatId = document.querySelector('#ChatId').value;
                        userConfig.ThreadId = document.querySelector('#ThreadId').value;
                        userConfig.EnableUser = document.querySelector('#EnableUser').checked;
                        userConfig.SilentNotification = document.querySelector('#SilentNotification').checked;
                        userConfig.DoNotMentionOwnActivities = document.querySelector('#DoNotMentionOwnActivities').checked;
                        userConfig.KeepSerieImage = document.querySelector('#KeepSerieImage').checked;
                        TelegramNotifierConfig.notificationType.saveNotificationTypes(userConfig);
                    } else {
                        config.UserConfigurations.push({
                            UserId: TelegramNotifierConfig.user.getSelectedUserId(),
                            UserName: document.querySelector('#userToConfigure').selectedOptions[0].text,
                            BotToken: document.querySelector('#BotToken').value,
                            ChatId: document.querySelector('#ChatId').value,
                            ThreadId: document.querySelector('#ThreadId').value,
                            EnableUser: document.querySelector('#EnableUser').checked,
                            SilentNotification: document.querySelector('#SilentNotification').checked,
                            DoNotMentionOwnActivities: document.querySelector('#DoNotMentionOwnActivities').checked,
                            KeepSerieImage: document.querySelector('#KeepSerieImage').checked
                        });
                        TelegramNotifierConfig.notificationType.saveNotificationTypes(config.UserConfigurations.find(x => x.UserId === TelegramNotifierConfig.user.getSelectedUserId()));
                    }
                    ApiClient.updatePluginConfiguration(TelegramNotifierConfig.pluginUniqueId, config).then(function (result) {
                        Dashboard.processPluginConfigurationUpdateResult(result);
                        resolve(result);
                    }).catch(reject);
                }).catch(reject);
            });
        },

        testBotConfig: function () {
            var button = this;
            button.disabled = true;
            TelegramNotifierConfig.saveConfig()
                .then(function () {
                    return ApiClient.getPluginConfiguration(TelegramNotifierConfig.pluginUniqueId);
                })
                .then(function (config) {
                    const userConfig = config.UserConfigurations.find(x => x.UserId === TelegramNotifierConfig.user.getSelectedUserId());
                    var threadId = userConfig.ThreadId;
                    if (threadId === '') {
                        threadId = null;
                    }
                    const params = {
                        botToken: userConfig.BotToken,
                        chatId: userConfig.ChatId,
                        threadId: threadId,
                    };
                    const url = new URL('/TelegramNotifierApi/TestNotifier', window.location.origin);
                    Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
                    return fetch(url);
                })
                .then(function (response) {
                    Dashboard.hideLoadingMsg();
                    if (!response.ok) {
                        throw new Error('Error while sending the test message to the telegram bot');
                    }
                    button.style.backgroundColor = 'green';
                    button.style.color = 'white';
                    button.dataset.i18n = 'Test passed';
                    button.textContent = t('Test passed');
                })
                .catch(function () {
                    button.style.backgroundColor = 'red';
                    button.style.color = 'white';
                    button.dataset.i18n = 'Test failed';
                    button.textContent = t('Test failed');
                })
                .finally(function () {
                    setTimeout(function () {
                        button.disabled = false;
                        button.style.color = '';
                        button.style.backgroundColor = '';
                        button.dataset.i18n = 'Test bot configuration';
                    button.textContent = t('Test bot configuration');
                    }, 2000);
                });
        }
    };

    let initialized = false;
    view.addEventListener('viewshow', async function () {
        if (!initialized) {
            initialized = true;
            try {
                await TelegramNotifierConfig.init();
            } catch (error) {
                initialized = false;
                throw error;
            }
        } else {
            TelegramNotifierConfig.loadConfig();
        }
    });
}