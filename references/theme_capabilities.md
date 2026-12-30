# 主题能力与接口索引

用这份索引查外观能力。字段以工作室「源码 → 编辑 → 能力查询」为准。让助手动手修改时，另查[协作开发](theme_collaboration.md)，不要把宿主命令写进 `render(context)`。

## 当前可用范围

| 目标或能力 | 现有范围 | 制作入口 |
| --- | --- | --- |
| 通用区域 | 24 个，含背景、消息、输入、系统状态栏和三个聊天弹起菜单 | `surfaces`，见[区域字段](theme_authoring_guide.md#surfaces) |
| 独立动作按钮 | 12 个，每个容器分别设置形状、颜色、图层及状态 | `surfaces["composer.send"]` 等，图像仍由 `icons` 管理 |
| 页面背景 | 63 个稳定页面目标，不携带会话 ID 或路由参数 | `surfaces["page.packages"]` 等，见[完整目标列表](theme_foundation_extensions.md) |
| 图标素材 | 14 个槽位，保留原有按钮业务和无障碍语义 | `icons` |
| 配色 | 36 个原生 Material token，可分别配置浅深 | `palette.light/dark` |
| 文字样式 | 全局、区域以及 15 个文字角色和 9 个语义位置 | `typography`、`surfaces[id].textStyle`、`textStyles[id]` |
| 聊天正文装饰 | 宿主匹配已有文字，不新增节点 | [`message.textDecorators(context)`](theme_script_api.md#聊天正文文字装饰器) |
| 消息附加组件 | 气泡与头像周围的 `text`、`row`、`column`、`shape`，容器内还可用 `spacer` | [JS 入口 `message.adornments(context, msg)`](theme_message_adornments.md) |
| 延迟展示绑定 | 时间、角色与模型、统计、用户和 AI 活动及视觉回复状态 | [`msg.text` 与只读字段](theme_message_adornments.md#binding) · [状态映射](theme_message_adornments.md#states) |
| 文字轮廓 | 独立颜色与 0–8 dp 宽度；0 关闭，省略继承 | `stroke`，与部件边框分开 |
| 渐变 | 线性和径向，2–16 个停点；部件填充与绘图层 | `fillGradient`、`gradient`，与同位置纯色互斥 |
| 图层 | 矩形、椭圆、线、图片、九宫格；前后景和原生状态条件 | `layers`，所有区域合计最多 128 层 |
| 原生反馈 | 按下等状态的过渡及涟漪配置，保持原点击处理 | `transition`、`ripple`，仅交互部件 |
| 文件附件 | 发送前后共用卡片；源码可限制文件名宽度、替换文件图标 | [composer.attachment.chip 与文件图标](theme_authoring_guide.md#composer-attachments) |
| 菜单按钮 | 添加附件和输入设置可分别调节旋转、光圈和选中颜色 | [menuIndicator 与 states.selected](theme_authoring_guide.md#menu-indicator) |
| 聊天弹起菜单 | 附件、模型、聊天设置分别定制，整体位置可向上、下、左调整 | `popupOffset`，各方向 0–256 dp |
| 输入提示 | 自定义占位文字、空字符串隐藏或恢复默认 | `surfaces.input.placeholder` |
| 模糊 | 单图层 0–8 dp，全局或页面背景整体 0–30 dp | 非零要求 Android 12/API 31 以上 |
| 素材 | PNG、JPEG、GIF、WebP、静态 SVG、TTF、OTF，共 96 个资源 ID；GIF 用于图标和普通图层，不用于九宫格 | 工作室“资源”；素材、源码与清单分别受预算限制 |

`surfaces` 提供 99 个可编辑标识（24 个通用区域、12 个动作按钮和 63 个页面背景），但它们有不同用途；页面背景只提供背景外观，图标槽只替换图像。这些标识不创建业务控件。每个接入位置实际消费的字段见手册。

## 从效果找到文件

- 配色、消息形状和已有设置读取：先用[入门工程](starter/README.md)
- 文件卡片与菜单联动：[composer.js](composer.js)；[比较 JS 强制覆盖、设计页优先和动态计算](theme_authoring_guide.md#render-priority)
- 气泡时间、已读、头像活动和统计：[message-adornments.js](message-adornments.js)
- 行列、可伸缩分割线和局部路径：[星轨](message-adornment-layout.js)；[图形与路径规则](theme_message_adornments.md#shape)
- 页面渐变与独立文字目标：[foundation.js](foundation.js)
- 原生过渡与涟漪：[interaction.ts](interaction.ts)，在外部编译成 CommonJS JS
- 渐变、独立发送按钮、占位文字和文字目标组合：[capabilities.js](capabilities.js)，可以直接作为 JS 入口导入
- 完整类型提示：[oktheme.d.ts](oktheme.d.ts)

自定义 `render` 应合并需要保留的 `context.appearance`。模式会在送入 JS 前展开；新增示例会替换自己声明的目标对象，并保留其他目标。`capabilities.js` 不新增业务事件或外部素材，不修改已有的发送、停止、输入风格或角色资料。

可从工作室源码区导入 JS，检查明暗预览后应用到角色草稿，再返回主题页保存。源码编辑器的浅深配色只服务代码可读性，与正在制作的主题色板分开。

## JS 上下文与边界

`render(context)` 同步返回 `Appearance`。上下文提供 `apiVersion`、实际 `mode`、展开的基础 `appearance`、完整 `colors`、只读 `viewport` 和 `settings` 中的四张类型映射。已知设置键及默认值见[设置参考](theme_settings_reference.md)。

`viewport` 提供宿主实际可用宽高 dp、600/840 dp 宽度分类、density 与系统 fontScale，全部冻结只读；测量、更新与示例见[窗口环境](theme_viewport.md)。

`context` 不提供聊天正文、草稿、系统能力目录、网络、文件、原生桥或任意组件树。`adornments` 的第二个参数 `msg` 构造延迟绑定；`msg.currentTime()` 让宿主显示当前时间，不给 JS 返回时间戳或定时器。原生显示状态和时钟变化不逐帧运行 JS。

源码 64 KiB、结果 128 KiB、QuickJS 内存 16 MiB，模块加载、`render`、`message.textDecorators` 和 `message.adornments` 各最多 100 ms。素材上限为 96 个 ID、单文件 8 MiB、总源码加素材 64 MiB、解码位图 41,943,040 像素。字体不计入位图像素；SVG 另限 512 KiB。完整主题根 JSON 最多 17 层，脚本工程和结果最多 16 层；完整包另限 64 个 ZIP 条目，与素材 ID 数分别计算。详见[完整预算](theme_authoring_guide.md#limits)。

## 编辑能力与取景范围

[机器可读清单](capabilities.json)里的 `messageAdornments` 是独立的脚本能力索引，不是 `Appearance` 字段或额外的 Surface ID。`bindings` 列出绑定名，`positions` 列出可用位置，`limits` 按一次返回计数。清单里的 `actions` 是 12 个动作按钮容器，不是工作室命令；`pages` 是可编辑背景，不是自动取景列表。`page.tokenConfig` 和 `page.help` 仅为旧主题保留读取与导入兼容，不计入可编辑目标。

助手应通过 `inspect` 的 `targets`、`fields` 和 `scenes` 分别确认可编辑目标、字段和可预览场景。例如 `page.aiChat` 的原生样例需要 `scene: "pages"` 和 `page_id: "page.aiChat"`；其他页面可在工作室中手动查看。参见[命令速查](theme_studio_commands.md#preview)。
