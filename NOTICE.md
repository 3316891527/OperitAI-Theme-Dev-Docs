# 资料来源与维护

文档、声明与工程示例来自 [Operit 项目](https://github.com/3316891527/Operit/tree/c1a092ef4173200d1574bc1ea23da9bec70312d1)，原项目及各贡献者保留其权利。依据 [GNU LGPL 第 3 版](LICENSE) 发布，许可包含 [GNU GPL 第 3 版](COPYING) 的条款。

本次独立整理：2026-12-21。提取[协议文档](https://github.com/3316891527/Operit/tree/c1a092ef4173200d1574bc1ea23da9bec70312d1/docs/doc-src/feature-protocol)与[示例工程](https://github.com/3316891527/Operit/tree/c1a092ef4173200d1574bc1ea23da9bec70312d1/plugins/examples/theme-script)，修订相对路径、能力统计和阅读索引，增加技能入口。历史验证记录仅供追溯，不是本次 Android 实测结论。

`references/starter.oktheme` 来自配套的原生主题入门示例。归档中的 `manifest.json` 对应 [完整包清单](references/starter-package-manifest.json)，其中的 `script` 对应 [脚本工程清单](references/starter/manifest.json)。归档入口与 [assets/main.js](references/starter/assets/main.js) 内容一致。完整包中的角色设置不属于脚本工程清单。

## 更新资料

在 **Operit 应用源码仓库** 使用 [theme_authoring.mjs](https://github.com/3316891527/Operit/blob/c1a092ef4173200d1574bc1ea23da9bec70312d1/tools/theme_authoring.mjs) 导出文档，核对本仓库的独立说明和链接后再同步。应同时检查能力清单、声明中的 ID 集合、工程外观与完整包内容。新增资料放在 `references/` 内，并更新[索引](index.md)。

当前目录列出 64 个可编辑的页面背景。`page.tokenConfig` 只为旧主题导入兼容而保留，不作为新主题的编辑目标。
