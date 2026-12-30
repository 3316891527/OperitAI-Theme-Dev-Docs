# Operit 自定义主题开发指南

给想制作第一套 `.oktheme` 的创作者，也给需要查字段、改脚本和排查导入问题的开发者。整份仓库也可以作为 Operit 技能 **`Operit_Theme_DEV`** 导入。

[与助手协作](references/theme_collaboration.md) · [开始制作](references/theme_authoring_guide.md#quickstart) · [文档索引](index.md) · [脚本 API](references/theme_script_api.md) · [下载入门主题](https://raw.githubusercontent.com/3316891527/OperitAI-Theme-Dev-Docs/main/references/starter.oktheme) · [下载技能 ZIP](https://github.com/3316891527/OperitAI-Theme-Dev-Docs/archive/refs/heads/main.zip)

## 和助手一起制作

在 Operit 的扩展市场中打开「技能 → 内置 → 主题制作指南」，安装 `Operit_Theme_DEV`，在「包管理 → 技能」中启用。已安装时，点击「检查更新」，有更新再点「更新」。安装器从本仓库的 `main` 读取资料，不需要重新安装应用。更新会替换托管文档和 `references/`，自己的作品请另存。

可以直接告诉助手：

> 从森林模板做个副本，把输入栏圆角从 24 dp 改为 8 dp。让我看看浅色、深色的前后对比，先不要应用。

[协作开发](references/theme_collaboration.md)讲解怎样接手已有草稿、只改指定字段、看原生预览，以及怎样把作品交回工作室。[工作室命令速查](references/theme_studio_commands.md)按任务列出参数、回执和异常处理。协作需要应用提供 `operit_editor` 的 `theme_studio` 命令组；手动制作不依赖此命令组。

## 自己动手做第一个改动

1. 先保存已有草稿。进入 **主题 → 基础 → 主题工作室 → 创作主题**，从工程菜单导入 [starter.oktheme](references/starter.oktheme)。工作室只载入脚本工程；完整主题导入会替换角色的主题设置，两者用途不同。
2. 打开「源码 → theme.json」，把浅色模式 `palette.light.primary` 的 `#386A4C` 改成 `#6151BA`，同步后切换浅色和深色预览。只改了 `light` 时，深色模式应保留原来的主色。
3. 满意后选择「应用到角色草稿」，返回主题页保存。只想学习源码时，阅读[入门工程说明](references/starter/README.md)即可，无需导入。

## 在聊天里增加原本没有的内容

例如「AI 头像下放一颗小星星，空闲时显示消息时间，回复时切成输入中；气泡下方的细线和名字等宽」。用 [消息附加组件](references/theme_message_adornments.md) 可以在 JS 中声明这些原生装饰，不需要读取正文或修改聊天记录。

想直接看效果，可在工作室副本里**任选一份导入脚本**：[时间、状态和统计](references/message-adornments.js) 或 [星轨：徽章与矢量路径](references/message-adornment-layout.js)。两份脚本均可独立使用，不依赖外部素材。要沿用原有主题，按[合并现有入口](references/theme_message_adornments.md#coexist)追加需要的节点。

## 按任务找资料

| 想做什么 | 从哪里开始 |
| --- | --- |
| 让助手接着手改后的版本做 | [工作室交接](references/theme_collaboration.md#handoff) · [保存、应用与导出](references/theme_collaboration.md#delivery) |
| 对比图片、动图和字体 | [素材与预览](references/theme_collaboration.md#media) · [素材命令](references/theme_studio_commands.md#assets) |
| 做一套浅色和深色外观 | [配色](references/theme_authoring_guide.md#palette) · [模式覆盖](references/theme_authoring_guide.md#modes) · [静态示例](references/starter/theme.json) |
| 修改气泡、按钮、图标和渐变 | [区域字段](references/theme_authoring_guide.md#surface-fields) · [页面与文字扩展](references/theme_foundation_extensions.md) |
| 改文件卡片、替换图标或关闭加号旋转 | [文件附件与菜单](references/theme_authoring_guide.md#composer-attachments) · [旋转与光圈](references/theme_authoring_guide.md#menu-indicator) |
| 设计页选了圆角，为什么仍显示切角？ | [三种优先权写法](references/theme_authoring_guide.md#render-priority) · [可导入示例](references/composer.js) |
| 让主题适应屏幕大小 | [只读窗口参数](references/theme_viewport.md) · [示例脚本](references/viewport.js) |
| 给头像加状态、气泡旁加已读 | [锚点与内外两侧](references/theme_message_adornments.md#anchor) · [状态映射](references/theme_message_adornments.md#states) |
| 画徽章、圆环、星形或自适应分隔线 | [行列与占位](references/theme_message_adornments.md#layout) · [用 JS 生成路径](references/theme_message_adornments.md#path) |
| 装饰聊天正文 | [文字装饰器](references/theme_script_api.md#聊天正文文字装饰器) · [正则与 Markdown 示例](references/message-text-decorators.js) |
| 查询支持的目标和参数 | [能力索引](references/theme_capabilities.md) · [设置参考](references/theme_settings_reference.md) · [类型声明](references/oktheme.d.ts) |
| 导入报错、脚本没有生效 | [源码诊断](references/theme_source_assistance.md) · [排错](references/theme_authoring_guide.md#troubleshooting) |

## 两种下载，不要混用

- **制作主题**：下载单个 `.oktheme`。GitHub 不会直接渲染这种归档，可查看同包的[完整清单](references/starter-package-manifest.json)和[入口脚本](references/starter/assets/main.js)。
- **手动安装开发技能**：也可以下载上方技能 ZIP，在 Operit 包管理的「技能」中导入。仓库根目录有 [SKILL.md](SKILL.md)，不需要把 `.oktheme` 当成技能导入。单独导入技能不会应用主题。已安装同名技能时不要重复导入，先备份自己修改过的资料。

## 版本与许可

主题脚本使用 `apiVersion: 1`，完整包使用 `schema: 1`。具体能力以当前安装包的「能力查询」和命令帮助为准。

资料与示例依据 [GNU LGPL v3.0](LICENSE) 分发，另附 [GPL v3 正文](COPYING)。详见[来源与许可](NOTICE.md)。
