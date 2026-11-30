# dsh-ui-codex-style

把 DSH NEXT 左侧导航整理成 Codex 风格的两列布局：最左侧一条 **52px 图标栏（rail）** 只放全局入口，右侧是工作区列。

```
┌────┬──────────────┐
│ ◆  │ DSH       ◧  │  ← 顶部：品牌 / 折叠按钮
│ ▦  │ ＋ 新建会话   │  ← 图标+文字居中，弱背景
│ ⊞  │  工作区列表   │  ← sidebar.workspaces
│ ⋯  │  （宿主原生）  │
│    │              │
│    │              │
│ ⚙  │              │
│ 👤 │              │
└────┴──────────────┘
 rail    column
```

- **rail**：面板图标（插件、插件市场、以及其他注册到 `sidebar.panellist` 的面板）、「更多」菜单、底部操作（Cordis 面板）、设置/头像。全部只显示图标，悬停显示文字提示。
- **column**：品牌行下方是带文字的「新建会话」整行按钮（图标+文字水平居中，常驻弱背景 `interactive-bg-hover`，悬停略深；上边距 2px、下边距 8px），其下是宿主原生的工作区浏览器（`sidebar.workspaces`），滚动行为与官方侧栏一致。Linux/Web 折叠成 `railOnly` 时「新建会话」退回图标栏顶部的图标按钮。

UI 参考了 [xinxing1708/DSH-Codex-Style](https://github.com/xinxing1708/DSH-Codex-Style) 的 rail 尺寸与配色思路（52px rail、36px 图标按钮、`interactive-bg-hover` 高亮），按 DSH NEXT 的 slot 规范重新实现，不依赖 DOM 搬运。

## 安装

### 方式一：让 DSH agent 安装（推荐）

在 DSH 对话里说「把这个目录安装为插件」并给出本仓库路径，agent 会调用 `plugin_manager install_bundle`，`target` 填仓库的绝对路径。DSH 会把它登记进当前 profile（`~/.dsh/profiles/desktop`）并立即生效。安装后请重启一次 DSH NEXT（原因见「已知限制」最后一条）。

### 方式二：手动安装

```bash
git clone https://github.com/loverbabyz/dsh-ui-codex-style.git
cd dsh-ui-codex-style
```

然后在 DSH 的插件管理里「安装本地 bundle」，选择该目录。安装后重启 DSH NEXT。

## 工作原理

1. `cordis.patch.yml` 把宿主自带的 `ui-sidebar` 插件设为 `disabled: true`，并插入本插件。
2. 宿主 `ui-sidebar` 原来声明的 slot（`sidebar`、`sidebar.panel.icon` → `sidebar.panellist`、`shell.leading`、`sidebar.settings`、`sidebar.footer.action`、`sidebar.panellist.actions`、`sidebar.session.action`、`sidebar.brand.mark/name`、`sidebar.toggle.badge`、`sidebar.workspaces`）全部由本插件按原样重新声明。**其他插件（插件管理器、插件市场、设置、账号、Cordis、定时任务、入口自定义、聊天导入、工作区浏览器）不用改一行**，仍然注册到同一个 key。
3. `client.js` 用 `React.createElement` 手写渲染，`<style>` 放在组件树里，不往 `document.body` 追加样式。

## 多平台适配

| 平台 | 展开态 | 收起态 |
|------|--------|--------|
| macOS | 顶部 52px 拖拽条（避开红绿灯）放折叠按钮，rail 从 y=52 开始 | 宿主把侧栏列宽设为 0，rail 随之隐藏；由标题栏 `shell.leading` 的按钮重新打开 |
| Windows（自绘标题栏） | 宿主 `.frame` 已留出标题栏高度；折叠按钮固定在标题栏左 12px | 同左，另加「新建会话」固定在 48px，并把系统菜单起点推到 84px |
| Linux / Web | 顶部 44px 品牌行 + 折叠按钮 | 宿主保留 56px 列，rail 切成 `railOnly`（显示 logo/折叠/新建/面板/更多/底部） |

窄窗口（抽屉模式）下沿用宿主 `drawer` 语义：`role="dialog"`、焦点陷阱、Esc 关闭、焦点归还到 `[data-sidebar-opener]`。

## 已知限制

- **macOS / Windows 收起态无法保留图标栏**：这是宿主 `AppFrame` 的硬编码（`collapsedWidth = darwin || windowsTitlebar ? 0 : 56`），插件层改不了列宽。要改只能改宿主。
- 展开时工作区列比宿主默认窄 52px（rail 占的宽度），可以拖拽列边框调宽。
- 「更多」菜单通过 `react-dom` portal 渲染到 `document.body`——因为 `.sidebarCol` 是 `overflow: hidden`，抽屉模式还带 `transform`，就地渲染会被裁掉。这与宿主 `Menu` 原语和参考插件的做法一致。
- 面板图标依赖宿主 sprite 里的 `#dsw-icon-<glyph>-<weight>` 符号；`new-chat-outline`、`panel-left-outline`、`apps-add-outline` 已确认存在。
- **安装 / 升级后请重启 DSH NEXT，只刷新页面可能不够**：安装时宿主 `ui-sidebar` 先卸载、本插件再重新声明 `sidebar.panellist`，中间该 slot 短暂 undeclared，已注册的面板行会被清掉（运行中改动 `client.js` 触发 HMR 重建时同理）。直接 `inject + register` 的面板（插件、歸藏设计、记忆、定时任务）会随重声明自动回来；用一次性门控延迟注册的第三方面板——已确认 dshmarket 1.73.18 的「插件市场」行——持着旧的 dispose 不再重注册。本机实测：热安装后刷新页面，该行仍未出现，重启 DSH NEXT 后恢复。冷启动时 dshmarket 对 `sidebar.panellist` 的订阅先于本插件的声明，行会正常注册，没有这个问题。

## 卸载 / 回滚

在 DSH 插件管理里卸载本插件即可，`cordis.patch.yml` 随之失效，宿主 `ui-sidebar` 自动恢复。

## 文件结构

```
├── client.js            客户端入口：组件、样式、slot 注册
├── index.js             Node 侧入口（空实现）
├── cordis.patch.yml     禁用 ui-sidebar + 插入本插件
├── package.json
├── icon.svg
├── locale/*.json        8 种语言的插件元信息
└── README.md
```

## License

MIT
