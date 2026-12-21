---
name: Operit_Theme_DEV
description: 帮助制作、调整、排查和打包 Operit 原生主题（.oktheme），涵盖主题工作室、明暗外观、JSON、QuickJS、图标素材、文字装饰与响应式布局。
---

# Operit 主题制作

用于 Operit 角色或角色组的原生主题。先判断交付物是局部字段、静态外观、脚本工程还是完整主题包。只在目标不明确时询问应用版本、要改的界面、明暗模式和需保留的已有设置。所有相对路径均从本技能目录读取。

## 按需读取资料

- 第一次制作：读 [入门示例](references/starter/README.md) 和 [制作手册](references/theme_authoring_guide.md#quickstart)。
- 修改现有主题：先读用户提供的工程清单和当前入口。用 [能力目录](references/capabilities.json) 确认目标 ID，再查 [字段与范围](references/theme_authoring_guide.md) 及 [设置参考](references/theme_settings_reference.md)。
- 渐变、页面、模糊、文字和交互：查 [外观扩展](references/theme_foundation_extensions.md)。聊天正文的正则与 Markdown 样式见 [文字装饰](references/theme_script_api.md#聊天正文文字装饰器)。
- 动态效果：查 [脚本 API](references/theme_script_api.md)、[类型声明](references/oktheme.d.ts) 与 [窗口环境](references/theme_viewport.md)。更多示例见 [索引](index.md)。
- 排错：使用 [工作室诊断](references/theme_source_assistance.md) 和 [验收清单](references/acceptance-current.md)，对照用户安装包的能力查询，不把旧构建当成最新版本。

## 制作与交付

1. 能用静态字段表达的效果优先修改 `theme.json`，保留未指定字段、原有素材与深浅色差异。不要把界面外观配置解释为可以创建业务控件或改写应用逻辑。
2. 需要 JS 时使用单文件 CommonJS，保留 `context.appearance` 和原有嵌套字段，不修改只读上下文。TS 及 `.d.ts` 仅供外部制作；不要当成可导入的 JS。检查素材路径、已声明 ID、容量限制与设备 API 要求。
3. 区分 [工程清单](references/starter/manifest.json) 和 [完整包根清单](references/starter-package-manifest.json)。完整 `.oktheme` 是 ZIP 容器，根目录直接包含 `manifest.json`，入口和素材使用清单指定的相对路径，不要套一层目录。参考 [示例包](references/starter.oktheme) 和 [打包说明](references/theme_authoring_guide.md#sharing)。
4. 编辑前保留原始文件，在副本上制作，作品不要存放在技能的 `references/` 内。不要自行覆盖用户正在使用的主题。交付时说明修改了什么、从哪里导入、如何预览与保存，以及哪些检查尚未完成。
5. JSON 校验、文件核对与 JS 语法检查不等于 QuickJS 运行或 Android 真机验收。没有实测时不要声明渲染效果已验证。
