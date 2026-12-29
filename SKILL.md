---
name: Operit_Theme_DEV
description: 制作、修改、排查和导出 Operit 原生主题（.oktheme）。支持在主题工作室与用户协作开发，用 operit_editor 编辑私有工程、管理素材、对比明暗预览，并按授权交付。涵盖文件附件、菜单展开效果、JSON 与 QuickJS 优先权、文字装饰和响应式布局。
---

# Operit 主题制作

用户只问写法时，直接给字段、示例或排错方法，不创建工程。用户要一起改主题、看实物或沿用上次的版本时，读[协作开发](references/theme_collaboration.md)，优先使用当前设备的工作室。只有来源、目标角色或交付范围不清楚时才追问。

## 协作开发

1. **先查能做什么。** 启用 `operit_editor`，向 `operit_editor:operit_editor` 传 `{"args":["help","theme_studio"]}`。用 `inspect` 核对当前可用动作、素材来源和预览通路。正文是 `args` 的第三个字符串，一次只传一个 JSON 对象。按需查[命令速查](references/theme_studio_commands.md)。没有可用命令时，说明限制，提供手动操作或文件方案，不声称已改到手机里。
2. **确认从哪一版开始。** 继续协作用 `project_show`；缺工程 ID 时先 `project_list`。新开副本时区分已应用脚本、已保存的工作室草稿、预设、空白工程和用户给的主题包。不要把上次的私有副本当作用户刚手改的草稿，也不要每轮重新创建副本。
3. **读后再改。** 记录目标、`project_id` 和 `revision`。先查实际入口、相关字段和模式覆盖，再做小范围 `source_patch`。写入使用读到的 `expected_revision` 和本次独立的 `request_id`。保留无关设置、素材和用户手改。冲突时读回并对比，不强行覆盖。
4. **用结果解释变化。** 检查 `pending_files`、`valid` 和 `diagnostics`。用 `validate` 的 `full` 检查明暗两种模式；外观未生效时用 `resolve` 区分模式覆盖和 JS 改写。能取景时用 `preview` 比较修改前后。只发给聊天的图片不表示模型看到了；未实际看到画面就不评价观感。
5. **按用户要求停在正确位置。** “先看看”只做私有副本和预览。保存到工作室、暂存到角色编辑页、正式应用、导出和撤回是不同操作。写回前核对最新绑定、未保存编辑与授权；只在用户明确要求时执行对应操作。交付说明改了什么、改到哪里、是否生效及还没验证什么。保留继续编辑所需的工程和版本信息。

## 修改外观时先分清对象

- **先确认谁决定最终值。** 设计页和 `theme.json` 修改同一份基础外观。当前模式按部件整体覆盖公共值，再把只读快照交给 JS。`render` 的返回值不与编辑器结果深合并，也不写回 JSON。冻结只限本次输入，换配置或窗口后会重新计算，不是最后点的操作获胜。
- **按意图分配字段。** 固定效果把字段写在对象展开之后；允许用户继续调节时，用 `已有值 ?? 默认值` 保留 `0`；增加动态能力只改计算字段，逐层保留其他外观、图层和状态。用 `resolve` 对比 `base → mode_input → resolved`。见[同一张卡片的三种写法](references/theme_authoring_guide.md#render-priority)。
- **附件与菜单分开改。** `surfaces["composer.attachment.chip"]` 管发送前后的普通文件，`icons["composer.attachment.chip.file"]` 只换文件图标。`composer.attachment` 和 `composer.settings` 的 `menuIndicator` 管旋转与光圈，`states.selected` 管展开颜色；`attachmentMenu` 和 `chatSettingsMenu` 管面板。不要给过期提示、删除图标或文件类型编造接口。见[字段与范围](references/theme_authoring_guide.md#composer-attachments)、[可导入的联动脚本](references/composer.js)。

## 手动制作与查阅

- 入门：读[示例工程](references/starter/README.md)与[第一次制作](references/theme_authoring_guide.md#quickstart)。所有路径相对本技能目录。制作前保留原件，作品另存到技能目录之外，更新会替换 `references/`。
- 静态外观：优先改 `theme.json`。按[能力清单](references/capabilities.json)确认目标 ID，按[制作手册](references/theme_authoring_guide.md)查字段和范围。外观不能创建业务控件或改写按钮逻辑。
- 动态外观：使用单文件 CommonJS，保留 `context.appearance` 和原有嵌套字段，不写入只读上下文。查[脚本 API](references/theme_script_api.md)、[设置键](references/theme_settings_reference.md)、[窗口环境](references/theme_viewport.md)和[类型声明](references/oktheme.d.ts)。TS 和 `.d.ts` 不可直接作为入口导入。
- 细节：查[渐变、页面与文字](references/theme_foundation_extensions.md)、[聊天文字装饰](references/theme_script_api.md#聊天正文文字装饰器)、[源码诊断](references/theme_source_assistance.md)与[问题定位](references/theme_authoring_guide.md#troubleshooting)。
- 打包：区分[工程清单](references/starter/manifest.json)和[完整包根清单](references/starter-package-manifest.json)。`.oktheme` 是 ZIP，根目录直接放 `manifest.json`，入口和素材按清单相对路径放置，不嵌套外层目录。参见[打包与分享](references/theme_authoring_guide.md#sharing)。语法检查、脚本求值、原生预览与实际应用分别说明。
