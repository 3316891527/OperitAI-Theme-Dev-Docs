# 原生主题制作资料

想和助手一起做，先看[协作开发](theme_collaboration.md)和[工作室命令速查](theme_studio_commands.md)。想手动改源码，从[入门工程](starter/README.md)开始。两种方式使用相同的主题字段，但私有副本与手机工作室草稿不是同一份文件。

先读[能力与接口索引](theme_capabilities.md)，再按效果查[制作手册](theme_authoring_guide.md)和[渐变、页面与文字扩展](theme_foundation_extensions.md)。已有主题参数可查[只读设置参考](theme_settings_reference.md)，流程与归档规则见[接口概览](theme_script_api.md)。

工作室源码页提供停笔检查、错误位置跳转、JSON 字段/目标/枚举/真实素材补全，以及当前安装包与 Android 系统的能力查询。JS 语法检查只编译，不执行脚本。操作与错误示例见[源码辅助](theme_source_assistance.md)。

[只读窗口环境](theme_viewport.md)供响应式外观使用；`context.viewport` 及其字段由运行时冻结，不能赋值、删除或替换。

[消息附加组件](theme_message_adornments.md)介绍怎样在已有气泡和头像旁创建文字和图形。想修改原有气泡查 `surfaces`，想高亮正文查[正文装饰器](theme_script_api.md#聊天正文文字装饰器)。三者是不同入口。

## 可以直接使用的文件

| 文件 | 用途 |
| --- | --- |
| [starter/README.md](starter/README.md) | 无外部素材工程，说明 JSON、清单与 JS 的导入顺序 |
| [minimal.ts](minimal.ts) | 保留基础外观并根据模式计算样式 |
| [foundation.js](foundation.js) | 页面渐变与独立文字样式，可作为 JS 入口导入 |
| [interaction.ts](interaction.ts) | 原生状态过渡与涟漪，外部编译为 CommonJS JS |
| [composer.js](composer.js) | [文件附件与菜单](theme_authoring_guide.md#composer-attachments)，演示[如何保留设计页配置](theme_authoring_guide.md#render-priority) |
| [viewport.js](viewport.js) | 读取实际可用宽高 dp、宽度分类、density 和系统 fontScale，空输入框显示实测值 |
| [message-adornments.js](message-adornments.js) | 气泡两侧时间、视觉已读、头像状态与统计 |
| [message-adornment-layout.js](message-adornment-layout.js) | 星轨：行列嵌套、圆环、渐变线与 SVG 路径 |
| [message-text-decorators.js](message-text-decorators.js) | 为聊天预览中的引号台词和 Markdown 旁白设置浅深色样式 |
| [capabilities.js](capabilities.js) | 页面渐变、独立发送按钮、输入提示和语义文字的组合示例 |
| [oktheme.d.ts](oktheme.d.ts) | 与运行时目标集合对齐的完整类型声明 |

当前包含 24 个通用区域、12 个独立动作按钮容器、64 个页面背景、14 个图标槽、36 个颜色 token、15 个文字角色与 9 个语义文字位置。素材清单最多 96 个 ID。各目标实际消费的字段、版本和平台要求见手册。

主题工作室“导入工程”只载入脚本工程；“应用到角色草稿”后还需在主题页保存。参数码不携带脚本或素材；完整主题导入按完整替换处理。源码编辑器使用独立浅深配色，主题颜色不影响代码可读性。

## 交付前

先做[作品自查](theme_authoring_guide.md#review)。完整包和脚本工程的清单层级不同，参见[打包与分享](theme_authoring_guide.md#sharing)。[返回总索引](../index.md)
