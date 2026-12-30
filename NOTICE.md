# 资料来源与许可

文档、声明与工程示例来自 [Operit 项目](https://github.com/3316891527/Operit/tree/c1a092ef4173200d1574bc1ea23da9bec70312d1)，原项目及各贡献者保留其权利。依据 [GNU LGPL 第 3 版](LICENSE) 发布，许可包含 [GNU GPL 第 3 版](COPYING) 的条款。

最初整理于 2026-12-21。提取[协议文档](https://github.com/3316891527/Operit/tree/c1a092ef4173200d1574bc1ea23da9bec70312d1/docs/doc-src/feature-protocol)与[示例工程](https://github.com/3316891527/Operit/tree/c1a092ef4173200d1574bc1ea23da9bec70312d1/plugins/examples/theme-script)，修订相对路径、能力统计和阅读索引，增加技能入口。

`references/starter.oktheme` 来自配套的原生主题入门示例。归档中的 `manifest.json` 对应 [完整包清单](references/starter-package-manifest.json)，其中的 `script` 对应 [脚本工程清单](references/starter/manifest.json)。归档入口与 [assets/main.js](references/starter/assets/main.js) 内容一致。完整包中的角色设置不属于脚本工程清单。

协作开发说明和设置键对照 [Operit Kong 2.0.0+15](https://github.com/3316891527/Operit/tree/1c01b55942b0d1306fd2aa4bc6f27442810a8e4f) 的[工作室命令](https://github.com/3316891527/Operit/blob/1c01b55942b0d1306fd2aa4bc6f27442810a8e4f/app/src/main/resources/operit/studio/commands.json)、[参数定义](https://github.com/3316891527/Operit/blob/1c01b55942b0d1306fd2aa4bc6f27442810a8e4f/app/src/main/resources/operit/studio/parameters.json)和原生实现整理。入门包与配套清单同步维护；旧版气泡设置键的兼容规则见[只读参数目录](references/theme_settings_reference.md#bubble-sides)。

文件附件、按钮反馈与外观求值示例依据 Operit 的[主题声明](https://github.com/3316891527/Operit/blob/3e57b617517d478e5ae7d47481529746095ca522/plugins/examples/theme-script/oktheme.d.ts)及[脚本求值实现](https://github.com/3316891527/Operit/blob/3e57b617517d478e5ae7d47481529746095ca522/app/src/main/java/com/ai/assistance/operit/core/theme/studio/ThemeScriptResolver.kt)整理。

消息附加组件的[类型声明](https://github.com/3316891527/Operit/blob/d5ade2db09d6df0eb1a636874c79c64e3d256aae/plugins/examples/theme-script/oktheme.d.ts)、[附加文字示例](https://github.com/3316891527/Operit/blob/d5ade2db09d6df0eb1a636874c79c64e3d256aae/plugins/examples/theme-script/message-adornments.js)和[星轨示例](https://github.com/3316891527/Operit/blob/d5ade2db09d6df0eb1a636874c79c64e3d256aae/plugins/examples/theme-script/message-adornment-layout.js)取自 Operit。教程对照[节点校验](https://github.com/3316891527/Operit/blob/d5ade2db09d6df0eb1a636874c79c64e3d256aae/app/src/main/java/com/ai/assistance/operit/data/theme/script/ThemeAdornmentNodes.kt)和原生呈现逻辑编写。消息、头像及引导页标识与[入门工程](https://github.com/3316891527/Operit/tree/d5ade2db09d6df0eb1a636874c79c64e3d256aae/plugins/examples/theme-script/starter)和[取景定义](https://github.com/3316891527/Operit/blob/d5ade2db09d6df0eb1a636874c79c64e3d256aae/app/src/main/java/com/ai/assistance/operit/core/theme/studio/StudioPreview.kt)一致。

可编辑页面与旧主题兼容字段分别对照 [页面目标表](https://github.com/3316891527/Operit/blob/d5ade2db09d6df0eb1a636874c79c64e3d256aae/app/src/main/java/com/ai/assistance/operit/data/theme/script/ThemeStyleTargets.kt)和[外观协议](https://github.com/3316891527/Operit/blob/d5ade2db09d6df0eb1a636874c79c64e3d256aae/app/src/main/java/com/ai/assistance/operit/data/theme/script/ThemeScriptContract.kt)整理。
