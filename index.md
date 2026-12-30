# 主题开发资料索引

[仓库首页](README.md) · [技能说明](SKILL.md) · [来源与许可](NOTICE.md)

## 01 · 协作开发

- [选择工程来源](references/theme_collaboration.md#start) · [从模板到圆角对比图](references/theme_collaboration.md#example)
- [手动修改后继续协作](references/theme_collaboration.md#handoff) · [选图片、动图和字体](references/theme_collaboration.md#media)
- [保存、交付与撤回](references/theme_collaboration.md#delivery) · [32 个命令速查](references/theme_studio_commands.md) · [处理冲突和异常](references/theme_studio_commands.md#errors)

## 02 · 手动制作

- [主题工作室的制作流程](references/theme_script_api.md#制作流程)
- [JSON 与 JavaScript 制作手册](references/theme_authoring_guide.md)
- [无外部素材入门工程](references/starter/README.md)：[静态外观](references/starter/theme.json)、[工程清单](references/starter/manifest.json)、[入口脚本](references/starter/assets/main.js)
- 完整主题：[下载归档](references/starter.oktheme) · [在线查看包清单](references/starter-package-manifest.json)

## 03 · 字段与能力

- [能力索引](references/theme_capabilities.md) · [机器可读清单](references/capabilities.json)
- [普通文件卡片与文件图标](references/theme_authoring_guide.md#composer-attachments) · [附件与聊天设置按钮](references/theme_authoring_guide.md#menu-indicator)
- [谁决定最终外观](references/theme_authoring_guide.md#render-priority) · [对比公共值、模式值和脚本结果](references/theme_collaboration.md#resolve-appearance)
- [设置键名、默认值和范围](references/theme_settings_reference.md)
- [渐变、页面背景与文字样式](references/theme_foundation_extensions.md)
- [只读窗口参数](references/theme_viewport.md) · [主题脚本 API](references/theme_script_api.md)
- [编辑、补全与诊断](references/theme_source_assistance.md)

### 消息附加组件

- [先做一个时间标签](references/theme_message_adornments.md#quick) · [和正文装饰器一起用](references/theme_message_adornments.md#coexist) · [四个锚点与方向](references/theme_message_adornments.md#anchor)
- [标签模板、时间、Token 与 TPS](references/theme_message_adornments.md#binding) · [草稿、思考、输出与视觉已读](references/theme_message_adornments.md#states)
- [行列容器与空白占位](references/theme_message_adornments.md#layout) · [自适应分割线](references/theme_message_adornments.md#match) · [几何形状与自绘路径](references/theme_message_adornments.md#shape)
- [同级 ID 和计数](references/theme_message_adornments.md#limits) · [样例不显示时怎么查](references/theme_message_adornments.md#check)

## 04 · 参考代码

| 文件 | 用途 |
| --- | --- |
| [oktheme.d.ts](references/oktheme.d.ts) | 目标 ID 和类型声明 |
| [minimal.ts](references/minimal.ts) | 从已有外观开始修改 |
| [interaction.ts](references/interaction.ts) | 状态过渡与涟漪 |
| [foundation.js](references/foundation.js) | 渐变与文字 |
| [composer.js](references/composer.js) | 保留手选形状，按窗口计算文件名宽度，按图标绑定调节菜单反馈 |
| [viewport.js](references/viewport.js) | 适配窗口与字体缩放 |
| [capabilities.js](references/capabilities.js) | 多项能力组合 |
| [message-adornments.js](references/message-adornments.js) | 气泡两侧时间、视觉已读、头像状态与统计 |
| [message-adornment-layout.js](references/message-adornment-layout.js) | 星轨：行列嵌套、圆环、渐变线与 SVG 路径 |
| [message-text-decorators.js](references/message-text-decorators.js) | 正则与 Markdown 文字装饰 |

## 05 · 排错与分享

- [常见错误与检查顺序](references/theme_authoring_guide.md#troubleshooting) · [交付前自查](references/theme_authoring_guide.md#review)
- [完整主题与参数分享码](references/theme_authoring_guide.md#sharing) · [资料目录](references/README.md) · [来源与许可](NOTICE.md)
