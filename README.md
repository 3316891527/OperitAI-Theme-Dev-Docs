# Operit 自定义主题开发指南

给想制作第一套 `.oktheme` 的创作者，也给需要查字段、改脚本和排查导入问题的开发者。整份仓库也可以作为 Operit 技能 **`Operit_Theme_DEV`** 导入。

[开始制作](references/theme_authoring_guide.md#quickstart) · [文档索引](index.md) · [脚本 API](references/theme_script_api.md) · [下载入门主题](https://raw.githubusercontent.com/3316891527/OperitAI-Theme-Dev-Docs/main/references/starter.oktheme) · [下载技能 ZIP](https://github.com/3316891527/OperitAI-Theme-Dev-Docs/archive/refs/heads/main.zip)

## 先做一个看得见的改动

1. 先保存已有草稿。进入 **主题 → 基础 → 主题工作室 → 创作主题**，从工程菜单导入 [starter.oktheme](references/starter.oktheme)。工作室只载入脚本工程；完整主题导入会替换角色的主题设置，两者用途不同。
2. 打开「源码 → theme.json」，把浅色模式 `palette.light.primary` 的 `#386A4C` 改成 `#6151BA`，同步后切换浅色和深色预览。只改了 `light` 时，深色模式应保留原来的主色。
3. 满意后选择「应用到角色草稿」，返回主题页保存。只想学习源码时，阅读[入门工程说明](references/starter/README.md)即可，无需导入。

## 按任务找资料

| 想做什么 | 从哪里开始 |
| --- | --- |
| 做一套浅色和深色外观 | [配色](references/theme_authoring_guide.md#palette) · [模式覆盖](references/theme_authoring_guide.md#modes) · [静态示例](references/starter/theme.json) |
| 修改气泡、按钮、图标和渐变 | [区域字段](references/theme_authoring_guide.md#surface-fields) · [页面与文字扩展](references/theme_foundation_extensions.md) |
| 让主题适应屏幕大小 | [只读窗口参数](references/theme_viewport.md) · [示例脚本](references/viewport.js) |
| 装饰聊天正文 | [文字装饰器](references/theme_script_api.md#聊天正文文字装饰器) · [正则与 Markdown 示例](references/message-text-decorators.js) |
| 查询支持的目标和参数 | [能力索引](references/theme_capabilities.md) · [设置参考](references/theme_settings_reference.md) · [类型声明](references/oktheme.d.ts) |
| 导入报错、脚本没有生效 | [源码诊断](references/theme_source_assistance.md) · [排错](references/theme_authoring_guide.md#troubleshooting) |

## 两种下载，不要混用

- **制作主题**：下载单个 `.oktheme`。GitHub 不会直接渲染这种归档，可查看同包的[完整清单](references/starter-package-manifest.json)和[入口脚本](references/starter/assets/main.js)。
- **安装开发技能**：下载上方技能 ZIP，在 Operit 包管理的「技能」中导入。仓库根目录有 [SKILL.md](SKILL.md)，不需要把 `.oktheme` 当成技能导入。单独导入技能不会应用主题。已安装同名技能时不要重复导入，先备份自己修改过的资料。

## 版本与许可

以 [Operit Kong 2.0.0+11 的源码快照](https://github.com/3316891527/Operit/tree/c1a092ef4173200d1574bc1ea23da9bec70312d1) 为本次整理基线。主题机器协议为 `apiVersion: 1`，完整包格式为 `schema: 1`。实际可用字段以安装包的「能力查询」为准。更新文档不会改变应用能力。

资料与示例依据 [GNU LGPL v3.0](LICENSE) 分发，另附 [GPL v3 正文](COPYING)。来源、整理范围与静态核对方法见[资料说明](NOTICE.md)。
