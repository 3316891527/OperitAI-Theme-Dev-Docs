# 主题开发资料索引

[仓库首页](README.md) · [技能说明](SKILL.md) · [资料版本](NOTICE.md)

## 01 · 从零开始

- [主题工作室的制作流程](references/theme_script_api.md#制作流程)
- [JSON 与 JavaScript 制作手册](references/theme_authoring_guide.md)
- [无外部素材入门工程](references/starter/README.md)：[静态外观](references/starter/theme.json)、[工程清单](references/starter/manifest.json)、[入口脚本](references/starter/assets/main.js)
- 完整主题：[下载归档](references/starter.oktheme) · [在线查看包清单](references/starter-package-manifest.json)

## 02 · 字段与能力

- [能力索引](references/theme_capabilities.md) · [机器可读清单](references/capabilities.json)
- [设置键名、默认值和范围](references/theme_settings_reference.md)
- [渐变、页面背景与文字样式](references/theme_foundation_extensions.md)
- [只读窗口参数](references/theme_viewport.md) · [主题脚本 API](references/theme_script_api.md)
- [编辑、补全与诊断](references/theme_source_assistance.md)

## 03 · 参考代码

| 文件 | 用途 |
| --- | --- |
| [oktheme.d.ts](references/oktheme.d.ts) | 目标 ID 和类型声明 |
| [minimal.ts](references/minimal.ts) | 从已有外观开始修改 |
| [interaction.ts](references/interaction.ts) | 状态过渡与涟漪 |
| [foundation.js](references/foundation.js) | 渐变与文字 |
| [viewport.js](references/viewport.js) | 适配窗口与字体缩放 |
| [capabilities.js](references/capabilities.js) | 多项能力组合 |
| [message-text-decorators.js](references/message-text-decorators.js) | 正则与 Markdown 文字装饰 |

## 04 · 验收与来源

- [手机基础验收](references/acceptance-current.md) · [工作室源码专项](references/theme_source_acceptance.md)
- [历史回归范围](references/verification-current.md) · [窗口环境验证记录](references/viewport-verification.md)（仅对应原项目当时的修订）
- [资料目录说明](references/README.md) · [来源及许可](NOTICE.md)
