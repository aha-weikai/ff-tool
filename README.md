# snippets

一个基于 Electron、React 和 TypeScript 开发的桌面端代码片段工具，用于快速搜索、选择并复制常用代码片段。

项目当前处于开发阶段，已经具备搜索浮窗、全局快捷键、键盘选择、剪贴板复制、SQLite 表初始化和基础片段管理窗口雏形。部分页面和数据流仍在完善中。

## 功能特性

- 全局快捷键唤起搜索浮窗。
- 无边框、透明、置顶的快速搜索窗口。
- 输入关键词后过滤片段列表。
- 支持方向键切换搜索结果。
- 按 `Enter` 将选中片段复制到剪贴板。
- 按 `Esc` 隐藏搜索浮窗。
- 主窗口提供片段管理界面雏形。
- 使用 `better-sqlite3` 初始化本地数据库表。
- 支持通过 `electron-builder` 打包 Windows、macOS 和 Linux 应用。

## 技术栈

| 分类 | 技术 |
| --- | --- |
| 桌面端 | Electron、electron-vite、electron-builder |
| 前端 | React 18、TypeScript、React Router |
| UI 与样式 | Ant Design、Tailwind CSS、Sass、IconPark |
| 交互 | React DnD、Clipboard API、Electron IPC |
| 数据库 | better-sqlite3 |
| 工程化 | ESLint、Prettier、Vite |

## 项目结构

```text
.
├── build/                       # electron-builder 构建资源
├── resources/                   # 应用运行资源，例如图标
├── src/
│   ├── main/                    # Electron 主进程
│   │   ├── db/                  # SQLite 初始化与 SQL IPC
│   │   ├── home/                # 主窗口创建与 IPC
│   │   ├── search/              # 搜索浮窗、快捷键与 IPC
│   │   └── utils/               # 窗口初始化和尺寸工具
│   ├── preload/                 # preload 脚本，对渲染层暴露安全 API
│   ├── renderer/                # React 渲染层
│   │   └── src/
│   │       ├── pages/search/    # 快速搜索页面
│   │       ├── pages/snippet/   # 片段管理页面雏形
│   │       ├── pages/config/    # 配置页面预留
│   │       ├── router/          # Hash Router 配置
│   │       ├── hooks/           # 渲染层 hooks
│   │       └── mock/            # 当前搜索使用的 mock 数据
│   └── types/                   # 全局类型声明
├── electron-builder.yml         # 应用打包配置
├── electron.vite.config.ts      # electron-vite 配置
├── package.json                 # 项目脚本与依赖
└── tsconfig*.json               # TypeScript 配置
```

## 环境要求

- Node.js 20，仓库中的 `.nvmrc` 已指定该版本。
- npm，当前仓库未提交 lock 文件，文档示例统一使用 npm。
- Windows、macOS 或 Linux 桌面环境。

如果本机安装了 nvm，可以先切换 Node 版本：

```bash
nvm use
```

## 安装依赖

```bash
npm install
```

安装完成后会执行 `electron-builder install-app-deps`，用于处理 Electron 原生依赖。

## 本地开发

启动开发环境：

```bash
npm run dev
```

预览已构建产物：

```bash
npm run start
```

## 常用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动 electron-vite 开发模式 |
| `npm run start` | 预览构建后的 Electron 应用 |
| `npm run typecheck` | 同时检查主进程和渲染层 TypeScript 类型 |
| `npm run lint` | 使用 ESLint 检查并自动修复代码 |
| `npm run format` | 使用 Prettier 格式化项目文件 |
| `npm run build` | 类型检查后构建应用 |
| `npm run build:unpack` | 构建未打包目录，便于本地验证 |
| `npm run build:win` | 构建 Windows 安装包 |
| `npm run build:mac` | 构建 macOS 安装包 |
| `npm run build:linux` | 构建 Linux 安装包 |

## 使用说明

1. 运行应用后会创建搜索浮窗和主窗口。
2. 使用全局快捷键显示或隐藏搜索浮窗。
3. 在搜索框输入关键词，列表会根据标题过滤结果。
4. 使用 `ArrowDown` 和 `ArrowUp` 切换选中项。
5. 按 `Enter` 复制当前选中片段内容并隐藏窗口。
6. 按 `Esc` 直接隐藏搜索窗口。

### 快捷键说明

`src/main/search/globalShortcut.ts` 当前实际注册的快捷键是 `Alt+'`。

代码注释和初始化配置中出现了 `Alt+Space`，但配置页和快捷键注册尚未打通，因此当前以主进程实际注册值为准。

## 数据存储

应用启动时会初始化 SQLite 数据库。

当前实现中数据库文件位置为：

```text
<用户主目录>/Desktop/kk.db
```

初始化表结构包括：

| 表名 | 说明 |
| --- | --- |
| `categories` | 片段分类 |
| `contents` | 片段内容 |
| `config` | 应用配置 |

首次启动且 `contents` 表为空时，会通过 `mockjs` 写入一批测试分类和测试片段。

## 关键实现位置

| 功能 | 文件 |
| --- | --- |
| 应用入口 | `src/main/index.ts` |
| 搜索浮窗创建 | `src/main/search/index.ts` |
| 全局快捷键 | `src/main/search/globalShortcut.ts` |
| 搜索窗口 IPC | `src/main/search/ipc.ts` |
| 主窗口创建 | `src/main/home/index.ts` |
| preload API | `src/preload/index.ts` |
| SQLite 连接 | `src/main/db/index.ts` |
| 数据库表初始化 | `src/main/db/tables.ts` |
| SQL IPC | `src/main/db/ipc.ts` |
| 路由配置 | `src/renderer/src/router/index.tsx` |
| 搜索页面 | `src/renderer/src/pages/search/index.tsx` |
| 搜索输入框 | `src/renderer/src/pages/search/components/searchBar/index.tsx` |
| 搜索结果选择 | `src/renderer/src/pages/search/components/resultList/useSelect.ts` |

## 当前开发状态

- 搜索列表当前仍使用 `src/renderer/src/mock/index.ts` 中的 mock 数据。
- SQLite 已有表初始化和 SQL IPC，但搜索页面尚未接入真实数据库数据。
- `snippet` 页面目前是片段管理界面原型，分类、列表和详情编辑能力尚未完成。
- `config` 页面为空，快捷键和数据库位置配置尚未形成完整 UI。
- `config` 初始数据包含 `databaseDirectory` 字段，但当前数据库连接仍写死在用户桌面的 `kk.db`。
- `electron-builder.yml` 中的应用标识、作者、更新地址等仍是模板值，发布前需要按实际项目修改。

## 打包

构建当前平台安装包前，建议先执行类型检查和普通构建：

```bash
npm run build
```

然后根据目标平台执行对应脚本：

```bash
npm run build:win
npm run build:mac
npm run build:linux
```

Windows 构建产物会使用 `electron-builder.yml` 中的 NSIS 配置生成安装包。

## 开发建议

后续可以优先完善以下方向：

1. 将搜索结果从 mock 数据切换到 SQLite 查询。
2. 完成片段新增、编辑、删除和分类管理。
3. 将快捷键配置写入 `config` 表并在主进程动态注册。
4. 将数据库目录配置接入真实数据库连接。
5. 补充发布信息、应用图标、自动更新地址和安装包元数据。

## License

当前仓库尚未声明许可证。
