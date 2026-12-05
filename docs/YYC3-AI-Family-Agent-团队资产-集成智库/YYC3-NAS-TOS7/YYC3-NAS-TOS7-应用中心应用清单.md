# 铁威马 F4-423（TOS 7）· 应用中心全量清单 **总数 335（2026-11-28 面板实测）**

> 🔄 **2026-11-28 实测复核**：应用中心「全部」页长截图实测 **总数 335**（本稿 11-23 版 287 系当时清点值；TOS 应用中心上游已新增 37 项），「已安装」页实测 **54**。全量 335 明细以《YYC3-NAS-TOS7-系统应用清单.md》§十五与清单 html「面板全量 · 335」视图为准；本稿保留 11-23 逐卡核对版作历史底稿。

> 📌 **2026-11-23 已全文并入**《YYC3-NAS-TOS7-系统应用清单.md》§十五（唯一权威清单）——本文件保留为原始逐卡核对稿，后续更新请改权威清单。

---

## 一、已安装汇总（✅，按卡片计 47 行）

| 应用 | 分类 | 类型 | 按钮 |
| ---- | ---- | :--: | :--: |
| Container Manager | 开发工具/实用工具 | 系统 | 打开 |
| Docker Engine | 实用工具 | 系统 ※ | 停用 |
| OpenClaw | 实用工具/其它 | 系统 | 启用 |
| TerraSync | 备份同步/实用工具 | 系统 | 打开 |
| CloudSync | 备份同步/实用工具 | 系统 | 打开 |
| VMs | 实用工具 | 系统 | 启用 |
| TFM Backup | 备份同步/实用工具 | 系统 | 打开 |
| Snapshot | 备份同步/实用工具 | 系统 | 打开 |
| TerraSync Client | 备份同步/实用工具 | 系统 | 打开 |
| USB Copy | 备份同步/实用工具 | 系统 | 打开 |
| 文件管理 | 实用工具 | 系统 | 打开 |
| 全局搜索 | 实用工具 | 系统 | 打开 |
| 文本编辑器 | 实用工具 | 系统 | 打开 |
| 磁盘健康管家 | 实用工具/安全性 | 系统 ※ | 打开 |
| 存储管理 | 实用工具 | 系统 | 打开 |
| Photos | 摄影录像/影音娱乐 | 系统 | 打开 |
| 影视 | 影音娱乐 | 系统 ※ | 打开 |
| Grafana | 开发工具 | Docker | 打开 |
| GitBucket | 实用工具 / 开发工具 | Docker | 打开 |
| Gitea | 开发工具 | Docker | 打开 |
| PlantUML Server | 开发工具 | Docker | 打开 |
| PocketBase | 开发工具 | Docker | 打开 |
| Code Server | 开发工具 | Docker | 打开 |
| Node-RED | 开发工具 | Docker | 打开 |
| n8n Workflow Automation | 实用工具 | Docker | 打开 |
| NGINX Unprivileged | 实用工具 | Docker | 打开 |
| Verdaccio | 开发工具 | Docker | 打开 |
| InfluxDB | 开发工具 | Docker | 打开 |
| Nginx Web Server | 网络服务 | Docker | 打开 |
| Caddy Web Server | 网络服务 | Docker | 打开 |
| Redis | 网络服务 | Docker ※ | 停用 |
| Ghost | 网络服务 | Docker | 打开 |
| Jellyseerr | 影音娱乐/实用工具 | Docker | 打开 |
| Navidrome | 影音娱乐 | Docker | 打开 |
| Bazzarr | 影音娱乐 | Docker | 打开 |
| RustFS | 备份同步/实用工具 | Docker | 打开 |
| Apprise | 实用工具 | Docker | 打开 |
| Trilium | 实用工具 | Docker | 打开 |
| 百度网盘 | 实用工具 | Docker ※ | 启用 |
| ClamAV | 安全性 | 三方 | 启用 |
| MariaDB | 实用工具 | 系统 ※ | 打开 |
| PHP 7.4 | 开发工具 | 系统 ※ | 停用 |
| PHP 8.0 | 开发工具 | 系统 ※ | 停用 |
| IT-Tools | 实用工具/开发工具 | 三方 | 打开 |
| Plex Media Server | 影音娱乐 | 三方 | 打开 |
| Portainer | 实用工具 | 三方 | 打开 |

---

## 二、分类全量清单

### 2.1 下载（13）

| 应用 | 类型 | 状态 | 建议 |
| ---- | :--: | :--: | :--: |
| qBittorrent | 三方 | ❌ | ☑ |
| Transmission | 三方 | ❌ | □ |
| Aria2 | 三方 🔶 | ❌ | □ |
| 迅雷 | 三方 | ❌ | □ |
| aMule | Docker | ❌ | □ |
| MeTube Download | 三方 | ❌ | ☑ |
| SABnzbd | Docker | ❌ | ☑ |
| Autobrr | Docker | ❌ | □ |
| CouchPotato | Docker | ❌ | □ |
| Jackett | Docker | ❌ | ☑ |
| Deluge | Docker | ❌ | □ |
| LazyLibrarian | Docker | ❌ | □ |
| Transmission（New 版） | Docker | ❌ | □ |

### 2.2 安全（5）

| 应用 | 类型 | 状态 | 建议 |
| ---- | :--: | :--: | :--: |
| ClamAV | 三方 | ✅ 启用 | — |
| 磁盘健康管家 | 系统 | ✅ 打开 | — |
| AdGuard Home | Docker | ❌ | ☑ |
| Authentik | Docker | ❌ | ☑ |
| Password Pusher | Docker | ❌ | ☑ |

### 2.3 实用工具（前两页 + 第四页，共 83 行；第三页见 2.3.1）

| 应用 | 类型 | 状态 | 建议 |
| ---- | :--: | :--: | :--: |
| Docker Engine | 系统 ※ | ✅ 停用 | — |
| Container Manager | 系统 | ✅ 打开 | — |
| OpenClaw | 系统 | ✅ 启用 | — |
| 在线 Office | 系统 ※ | ❌ | □ |
| TerraSync | 系统 | ✅ 打开 | — |
| CloudSync | 系统 | ✅ 打开 | — |
| iSCSI Manager | 系统 | ❌ | □ |
| VMs | 系统 | ✅ 启用 | — |
| TFM Backup | 系统 | ✅ 打开 | — |
| Snapshot | 系统 | ✅ 打开 | — |
| TerraSync Client | 系统 | ✅ 打开 | — |
| USB Copy | 系统 | ✅ 打开 | — |
| Apache Tomcat | 三方 | ❌ | □ |
| MySQL | 三方 | ❌ | □ |
| elFinder | 三方 | ❌ | □ |
| MantisBT | 三方 | ❌ | □ |
| Centralized Backup | 系统 | ❌ | ☑ |
| MyBB | 三方 | ❌ | □ |
| MariaDB | 系统 ※ | ✅ 打开 | — |
| FreshRSS | 三方 | ❌ | ☑ |
| TNAS PC | 系统 | ⬇ | — |
| phpBB | 三方 | ❌ | □ |
| VPN Server | 系统 | ❌ | □ |
| Portainer | 三方 | ✅ 打开 | — |
| VirtualBox | 三方 | ❌ | □ |
| 花生壳 | 三方 | ❌ | □ |
| Web Server | 系统 🔶 | ❌ 🔶 | □ |
| phpMyAdmin | 三方 | ❌ | ☑ |
| Log Center | 系统 | ❌ | ☑ |
| Nextcloud | 三方 | ❌ | ☑ |
| Joomla! | 三方 | ❌ | □ |
| Net2FTP | 三方 | ❌ | □ |
| WordPress | 三方 | ❌ | □ |
| ElephantDrive | 三方 | ❌ | □ |
| 微力同步 | 三方 | ❌ | □ |
| 禅道 | 三方 | ❌ | □ |
| 文件管理 | 系统 | ✅ 打开 | — |
| e107_cms | 三方 | ❌ | □ |
| 全局搜索 | 系统 | ✅ 打开 | — |
| 文本编辑器 | 系统 | ✅ 打开 | — |
| 磁盘健康管家 | 系统 ※ | ✅ 打开 | — |
| Home Assistant | Docker | ❌ | ☑ |
| Mealie | Docker | ❌ | ☑ |
| GitBucket | Docker | ✅ 打开 | — |
| HomeBox | Docker | ❌ | ☑ |
| OctoPrint | Docker | ❌ | □ |
| Kavita | 三方 | ❌ | ☑ |
| Uptime Kuma（第 1 条） | Docker | ❌ | ☑ |
| Calibre-Web | Docker | ❌ | ☑ |
| DocuSeal | Docker | ❌ | □ |
| Memos（第 1 条） | Docker | ❌ | ☑ |
| 片段HUB | 三方 | ❌ | □ |
| DuckDNS | Docker | ❌ | □ |
| TeamSpeak3 | 三方 | ❌ | □ |
| Goldsmiths Site Builder | Docker | ❌ | □ |
| 网络UPS | 三方 | ❌ | □ |
| ConvertX | Docker | ❌ | □ |
| Stirling PDF | Docker | ❌ | ☑ |
| SuperTux | 三方 | ❌ | □ |
| RustFS | Docker | ✅ 打开 | — |
| 短链接 | 三方 | ❌ | □ |
| docker | Docker | ❌ | □ |
| ddns-updater | Docker | ❌ | □ |
| Vikunja | Docker | ❌ | ☑ |
| KK 现场影像记录 | Docker | ❌ | □ |
| LogSentinel | 三方 | ❌ | □ |
| Metabase | Docker | ❌ | □ |
| Uptime Kuma（第 2 条） | Docker | ❌ | □ |
| Apprise | Docker | ✅ 打开 | — |
| ChangeDetection.io | Docker | ❌ | □ |
| TriliumNext Notes | Docker | ❌ | ☑ |
| 2fauth | Docker | ❌ | ☑ |
| 大小写转换器 | Docker | ❌ | □ |
| DumbPad | Docker | ❌ | □ |
| 个人订阅台账 | Docker | ❌ | ☑ |
| SearXNG | Docker | ❌ | ☑ |
| Snapdrop | Docker | ❌ | ☑ |
| 批量重命名 | 三方 | ❌ | □ |
| Glances | Docker | ❌ | ☑ |
| Memos（第 2 条） | Docker | ❌ | □ |
| Apprise API | Docker | ❌ | □ |
| ddns-go | Docker | ❌ | ☑ |
| filedrop-v2 | Docker | ❌ | □ |
| Firefly III | Docker | ❌ | ☑ |
| Grist | Docker | ❌ | □ |
| Grocy | Docker | ❌ | ☑ |
| docker-nginx-unprivileged | Docker | ❌ | □ |
| PairDrop | Docker | ❌ | ☑ |
| PeaNUT | Docker | ❌ | □ |
| 符号链接管理器 | Docker | ❌ | □ |
| Trilium | Docker | ✅ 打开 | — |
| Vert | Docker | ❌ | □ |
| Alist Sync | Docker | ❌ | ☑ |
| CopyParty | Docker | ❌ | □ |
| Dashy | Docker | ❌ | □ |
| Databag | Docker | ❌ | □ |
| DumbAssets / DumbBudget / DumbDrop / DumbTerm | Docker | ❌ | □ |
| etherpad | Docker | ❌ | □ |
| Healthchecks | Docker | ❌ | ☑ |
| hfs | Docker | ❌ | □ |
| Linkding | Docker | ❌ | ☑ |
| Opengist | Docker | ❌ | □ |
| Pdfding | Docker | ❌ | □ |
| PicoShare | Docker | ❌ | □ |
| pingvin-share | Docker | ❌ | □ |
| PrivateBin | Docker | ❌ | ☑ |
| Psitransfer | Docker | ❌ | □ |
| RSSHub | Docker | ❌ | □ |
| SilverBullet | Docker | ❌ | □ |
| Wallos | Docker | ❌ | ☑ |
| 百度网盘 | Docker ※ | ✅ 启用 | — |
| 存储管理 | 系统 | ✅ 打开 | — |
| beaverhabits | Docker | ❌ | □ |
| DumbDo | Docker | ❌ | □ |

#### 2.3.1 实用工具

| 应用 | 类型 | 状态 | 建议 |
| ---- | :--: | :--: | :--: |
| Chromium 网页浏览器 | 三方 | ❌ | □ |
| 系统信息面板 | 系统 ※ | ❌ | ☑ |
| Tailscale | Docker | ❌ | ☑ |
| NetCheck | 三方 | ❌ | □ |
| Calibre | 三方 | ❌ | □ |
| AdGuardHome | Docker | ❌ | ☑ |
| Hermes Agent | Docker | ❌ | □ |
| ZeroTier | Docker | ❌ | ☑ |
| 性能监测 | 系统 ※ | ❌ | ☑ |
| FileBrowser | Docker | ❌ | ☑ |
| AList File Manager | Docker | ❌ | ☑ |
| IT-Tools | 三方 | ✅ 打开 | — |
| Beszel Monitor | Docker | ❌ | ☑ |
| CAD Viewer | 三方 | ❌ | □ |
| Jellyseerr | Docker | ✅ 打开 | — |
| Vaultwarden | Docker | ❌ | ☑ |
| Pi Agent for TOS | Docker | ❌ | □ |
| Dockge | Docker | ❌ | ☑ |
| SFTPGo 文件服务器 | Docker | ❌ | ☑ |
| Htop (CLI) | Docker | ❌ | □ |
| Transmission4_okm | 三方 | ❌ | □ |
| OpenJDK17 | 系统 ※ | ✅ 卸载 | — |
| 局域网MAC查询 | 系统 ※ | ❌ | □ |
| Radarr | Docker | ❌ | ☑ |
| FileBrowser Quantum | Docker | ❌ | □ |
| Python | 系统 ※ | ✅ 卸载 | — |
| 生活工具箱 | 系统 ※ | ❌ | □ |
| Dockhand | Docker | ❌ | □ |
| Paperless-ngx | Docker | ❌ | ☑ |
| NodeJS 22.x | 系统 ※ | ❌ | □ |
| NGINX Unprivileged | Docker | ✅ 打开 | — |
| 思源笔记 | Docker | ❌ | ☑ |
| Jackett | Docker | ❌ | ☑ |
| Seerr | Docker | ❌ | □ |
| Trivy 扫描器 | Docker | ❌ | □ |
| Sonarr | Docker | ❌ | ☑ |
| SSD Assistant | 三方 | ❌ | □ |
| Ekko Studio | Docker | ❌ | □ |
| 本機 AI | 三方 | ❌ | □ |
| n8n Workflow Automation | Docker | ✅ 打开 | — |
| InfluxDB | Docker | ❌ | □ |
| Actual Budget | Docker | ❌ | ☑ |

### 2.4 开发工具（22）

| 应用 | 类型 | 状态 | 建议 |
| ---- | :--: | :--: | :--: |
| PHP 7.4 | 系统 ※ | ✅ 停用 | — |
| Container Manager | 系统 | ✅ 打开 | — |
| PHP 8.0 | 系统 ※ | ✅ 停用 | — |
| Java虚拟机 | 系统 ※ | ❌ | □ |
| Bastillion | Docker | ❌ | □ |
| GitLab | Docker | ❌ | □ |
| IT-Tools | 三方 | ✅ 打开 | — |
| DSH（TOS 版） | 三方 | ❌ | □ |
| Grafana | Docker | ✅ 打开 | — |
| GitBucket | Docker | ✅ 打开 | — |
| Gitea | Docker | ✅ 打开 | — |
| Adminer | Docker | ❌ | ☑ |
| Cloudbeaver | Docker | ❌ | □ |
| PlantUML Server | Docker | ✅ 打开 | — |
| PocketBase | Docker | ✅ 打开 | — |
| Kanboard | Docker | ❌ | □ |
| Code Server | Docker | ✅ 打开 | — |
| DokuWiki | Docker | ❌ | □ |
| HedgeDoc | Docker | ❌ | ☑ |
| Node-RED | Docker | ✅ 打开 | — |
| Verdaccio | Docker | ✅ 打开 | — |
| InfluxDB | Docker | ✅ 打开 | — |

### 2.5 影音娱乐（41）

| 应用 | 类型 | 状态 | 建议 |
| ---- | :--: | :--: | :--: |
| 影视 | 系统 ※ | ✅ 打开 | — |
| Photos | 系统 | ✅ 打开 | — |
| Plex Media Server | 三方 | ✅ 打开 | — |
| 多媒体服务器 | 系统 | ❌ | □ |
| Emby Server | 三方 | ❌ | □ |
| iTunes 服务器 | 系统 | ❌ | □ |
| 影视客户端 | 系统 | ⬇ | — |
| Radarr | Docker | ❌ | ☑ |
| Navidrome | Docker | ✅ 打开 | — |
| Sonarr | Docker | ❌ | ☑ |
| Prowlarr | Docker | ❌ | ☑ |
| Navidrome Music Server | 三方 | ❌ | □ |
| Kavita | Docker | ❌ | ☑ |
| Jellyseerr | Docker | ✅ 打开 | — |
| Lidarr | Docker | ❌ | □ |
| Kavita Reading Server | 三方 | ❌ | □ |
| Bazzarr | Docker | ✅ 打开 | — |
| MediaMTX 流媒体服务器 | 三方 | ❌ | □ |
| Tautulli | Docker | ❌ | ☑ |
| SickChill | Docker | ❌ | □ |
| Jellyseerr（New 版） | Docker | ❌ | □ |
| MeTube | Docker | ❌ | ☑ |
| Ombi | Docker | ❌ | □ |
| Navidrome（New 版） | Docker | ❌ | □ |
| EmbyStat | Docker | ❌ | □ |
| Lyric Music Server | Docker | ❌ | □ |
| EmulatorJS | Docker | ❌ | □ |
| Emby | Docker | ❌ | □ |
| ImgCompress | Docker | ❌ | □ |
| RomM | Docker | ❌ | □ |
| Threadfin | Docker | ❌ | □ |
| Overseerr | Docker | ❌ | ☑ |
| Komga | Docker | ❌ | ☑ |
| nzbfast | Docker | ❌ | □ |
| Readarr | Docker | ❌ | □ |
| Gopeed | Docker | ❌ | □ |
| Medusa | Docker | ❌ | □ |
| Mylar3 | Docker | ❌ | □ |
| oPodSync | Docker | ❌ | □ |
| Podfetch | Docker | ❌ | □ |
| rdt-client | Docker | ❌ | □ |

### 2.6 摄影录像（2）

| 应用 | 类型 | 状态 | 建议 |
| ---- | :--: | :--: | :--: |
| Photos | 系统 | ✅ 打开 | — |
| Surveillance Manager | 系统 | ❌ | ☑ |

### 2.7 网络服务（33）

| 应用 | 类型 | 状态 | 建议 |
| ---- | :--: | :--: | :--: |
| VPN Server | 系统 | ❌ | □ |
| 贝锐蒲公英 | 三方 | ❌ | □ |
| FileBrowser Quantum | Docker | ❌ | ☑ |
| ZeroTier | Docker | ❌ | ☑ |
| WireGuard Easy | Docker | ❌ | ☑ |
| WireGuard | Docker | ❌ | □ |
| SiYuan | Docker | ❌ | ☑ |
| Audiobookshelf Server | 三方 | ❌ | ☑ |
| Nginx Web Server | Docker | ✅ 打开 | — |
| Caddy Web Server | Docker | ✅ 打开 | — |
| MediaMTX 流媒体服务器 | 三方 | ❌ | □ |
| Redis | Docker ※ | ✅ 停用 | — |
| Nextcloud | Docker | ❌ | ☑ |
| 短链接 | 三方 | ❌ | □ |
| Ghost | Docker | ✅ 打开 | — |
| ntfy | Docker | ❌ | ☑ |
| Vikunja | Docker | ❌ | ☑ |
| Draw.io | Docker | ❌ | ☑ |
| Rallly | Docker | ❌ | □ |
| VoceChat | Docker | ❌ | □ |
| Wiki.js | Docker | ❌ | ☑ |
| Blinko | Docker | ❌ | □ |
| Homepage | Docker | ❌ | ☑ |
| Lucky | Docker | ❌ | □ |
| UniFi Network Controller | Docker | ❌ | □ |
| Cloudflared Web | Docker | ❌ | ☑ |
| ESPHome | Docker | ❌ | □ |
| Focalboard | Docker | ❌ | □ |
| Glance | Docker | ❌ | □ |
| GoatCounter | Docker | ❌ | □ |
| Gotify | Docker | ❌ | ☑ |
| NocoDB | Docker | ❌ | ☑ |
| Umami | Docker | ❌ | □ |

---

### 2.8 备份同步（20）

| 应用 | 类型 | 状态 | 建议 |
| ---- | :--: | :--: | :--: |
| TerraSync | 系统 | ✅ 打开 | — |
| CloudSync | 系统 | ✅ 打开 | — |
| Duple Backup Vault | 系统 | ❌ | ☑ |
| TFM Backup | 系统 | ✅ 打开 | — |
| Snapshot | 系统 | ✅ 打开 | — |
| TerraSync Client | 系统 | ✅ 打开 | — |
| USB Copy | 系统 | ✅ 打开 | — |
| Centralized Backup | 系统 | ❌ | ☑ |
| Duple Backup | 系统 | ❌ | ☑ |
| TPC Backupper | 系统 | ⬇ | □ |
| ElephantDrive | 三方 | ❌ | □ |
| 微力同步 | 三方 | ❌ | □ |
| Duplicati | Docker | ❌ | ☑ |
| Resilio Sync | Docker | ❌ | ☑ |
| Syncthing | Docker | ❌ | ☑ |
| RustFS | Docker ※ | ✅ 打开 | — |
| miniserve | Docker | ❌ | □ |
| Cloudreve | Docker | ❌ | □ |
| FileGator | 三方 | ❌ | □ |
| Sharry | 三方 | ❌ | □ |

> **关键发现**：备份链路目前只有 **CloudSync（云同步）+ Snapshot（快照）+ TFM Backup / USB Copy（本地）**，而 **Duple Backup 与 Duple Backup Vault 均未安装** → 缺少 TOS 原生的「整机/文件夹级异地备份」能力。建议优先补齐（见第四节 P0）。

---

## 三、分类页未包含的条目（出现在「全部」长截图，类型待补）

| 应用 | 说明 |
| ---- | ---- |
| 媒体 | Jellyfin（未出现）、PhotoPrism |
| 监控 | Netdata 类（GoatCounter、Beszel 已出现） |
| 网络 | 无（Tailscale、Lucky、Rallly 均已在分类图中出现） |
| 其它 | Ollama、Flowise、label-studio、ChatGPT Next Web、Qdrant（这些在「全部」长截图中出现但分类页未包含） |

> 「其它」不是 TOS 分类，本表最后一行仅指“未归入任何现有分类页”的条目。

---

## 四、建议安装（按 F4-423 实际负载排序）

### P0 · 先装（安全与数据保障）

| 应用 | 理由 | 不做的影响 |
| ---- | ---- | ---- |
| AdGuard Home | 全屋 DNS 去广告/防追踪，一次配置全设备生效 | 广告与追踪直连；可后续再补 |
| WireGuard Easy / ZeroTier / **Tailscale** | 不开放公网端口即可远程访问 NAS；Tailscale 零配置优先，ZeroTier/WireGuard 作备选（三选一，避免路由冲突） | 依赖端口映射，攻击面大 |
| **Vaultwarden** | 自建密码库，数据自主、支持 Bitwarden 客户端 | 密码散落在浏览器/手机厂商云，迁移困难 |
| Authentik | 统一登录与 2FA，服务多时避免口令散落 | 各服务独立口令，轮换成本高 |
| Password Pusher / PrivateBin | 临时密码与敏感文本的安全传递 | 用微信/邮件明文传递，泄露风险 |
| Centralized Backup + Snapshot（已装） | 系统级备份与快照是防勒索的硬保障 | 误删/勒索不可逆 |
| **Duple Backup + Duple Backup Vault（均未装）** | TOS 原生异地/离线备份，配合已装的 Snapshot 形成 3-2-1 | 仅本机快照与云同步，缺异地副本 |
| Uptime Kuma | 所有自建服务的存活与告警入口 | 服务挂了不自知 |
| qBittorrent + Jackett + Prowlarr + Radarr/Sonarr | 下载与媒体自动化闭环 | 手动维护媒体库，耗时 |
| 影视（已装）或 Plex/Emby 三选一 | N5095 核显可硬解，多套并存会抢 CPU | 同时跑多套将导致转码卡顿 |

### P1 · 按需（体验提升）

| 应用 | 理由 |
| ---- | ---- |
| Navidrome（已装）/ Audiobookshelf | 音乐与有声书，资源占用低 |
| Kavita / Komga | 漫画与电子书库，二选一 |
| Calibre-Web | 电子书管理与在线阅读 |
| MeTube / MeTube Download | 网页视频离线归档 |
| Home Assistant + ESPHome | 智能家居中枢（HA 常驻内存 ≥1GB，建议 8GB 内存） |
| Code Server | 浏览器内写脚本，免装本地环境 |
| Stirling PDF / DocuSeal / Pdfding | 本地 PDF 处理与签署，隐私优于在线工具 |
| Paperless-ngx | 票据文档 OCR 归档（已可在应用中心直接安装） |
| FileBrowser | 网页文件管理与分享（比 TOS 自带更适合多用户） |
| Beszel Monitor | 轻量主机与容器监控，资源占用低 |
| Dockge | Compose 可视化编排，适合管理自建栈 |
| Memos / Trilium（已装）/ 思源 | 笔记三选一，避免数据分散 |
| Wallos / 个人订阅台账 | 订阅与账目管理 |
| Linkding / FreshRSS | 书签与 RSS 聚合 |
| SearXNG | 自建隐私搜索 |
| Homepage / Glance / Dashy | 服务导航页三选一 |
| Gotify / ntfy | 自建推送，配合监控告警 |
| Cloudflared Web | 无公网 IP 暴露内网服务（需 CF 托管域名） |
| ddns-go / ddns-updater | 动态域名（与 VPN 方案二选一或并用） |
| Glances / Metabase / Grafana（已装） | 监控可视化，避免重复部署 |
| NocoDB / Grist / Metabase | 轻量数据表/BI，按需选一 |
| Gitea（已装） | 替代 GitLab 的轻量私有 Git |
| RustFS（已装） | S3 兼容对象存储，可用于媒体外置 |
| Surveillance Manager | 有监控摄像头时再装 |

### 明确不建议

| 应用 | 原因 |
| ---- | ---- |
| GitLab | 常驻内存 ≥4GB，与 F4-423 定位不符；保留 Gitea |
| VirtualBox / VMs 同时启用 | 与 Docker 争抢 CPU/内存；NAS 优先容器化 |
| MySQL 与 MariaDB 并存 | 已装 MariaDB，重复服务 |
| Emby / Plex / 影视 多套并存 | 转码与刮削重复消耗资源 |
| Dumb* 系列全装 | 功能重叠的轻量玩具容器，按需试玩 |
| 迅雷 / 百度网盘 / 花生壳 / 蒲公英 | 国内合作客户端，隐私与后台常驻需自行评估；能用开源替代时优先开源 |

---

## 五、资源与容量建议（F4-423 / N5095）

| 维度 | 建议 |
| ---- | ---- |
| 内存 | 4GB：常驻容器 ≤10；8GB：≤15。Docker 服务请统一在 Portainer 设置 `mem_limit` |
| 转码 | 只保留一套媒体服务，开启核显硬解（VAAPI），避免软解打满 CPU |
| 数据库 | 复用已装的 MariaDB / Redis，不再起独立实例 |
| 网络 | 统一 8xxx 端口段 + 反向代理（Caddy/Nginx）做域名与 HTTPS |
| 备份 | 3-2-1：本机快照 + 第二台设备（Duple Backup）+ 异地/云（CloudSync） |
| 安全 | 关闭默认 admin 外网访问；启用 2FA；定期 `docker ps` 审计未使用容器 |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
