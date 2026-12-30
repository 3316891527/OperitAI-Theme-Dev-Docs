# 在主题工作室与助手协作开发

可以一起修改设备上的主题，不必每轮传一份 ZIP。助手在独立工程里编辑，用户可以看预览、提出修改，再决定把作品留在副本、带回工作室、应用到角色，还是导出文件。

[选择起点](#start) · [跟做一次](#example) · [手动修改后怎么接着做](#handoff) · [素材与预览](#media) · [交付与撤回](#delivery) · [命令速查](theme_studio_commands.md)

## 可以直接这样说

> 用森林模板做个副本。把输入栏的圆角改成 8 dp，给我看浅色和深色的前后对比。先别应用。

> 我在手机上改好了深色气泡，已经保存到工作室。从这份草稿接着做，只改浅色的文字对比度，保留我改的深色样式。

> 保留原来的附件卡片和引号高亮，只在 AI 气泡下加一个名字和速度的组合。没有速度时只留名字。看聊天预览，不要应用。

> 用我发的字体做一张中英混排样张，和系统字体对照。先不要替换主题里的字体。

通常只需说明想改哪里、要保留什么，不必先找工程 ID 或截图。下面是助手执行这些任务时需要的步骤。需要原件、授权或打开前台界面时，再告诉用户具体缺少什么。

<a id="start"></a>
## 先选对起点

使用 Operit 平台编辑器的 `theme_studio` 命令组。它运行在 Operit 宿主中，不能写进主题的 `render(context)`。先查本机帮助，再用 `inspect` 查看所需能力；技能不能给旧安装包增加命令。

| 用户想从哪里继续 | 应该做什么 |
| --- | --- |
| 上一轮助手做的版本 | 已知 `project_id` 就 `project_show`；要找回工程先 `project_list`，核对名称、目标、版本和时间。有多个候选且无法确定时请用户选。 |
| 手机工作室里刚改的版本 | 先让用户把手改保存为工程草稿。`project_open` 选 `from: "studio"`，读取的是已保存版本，未保存的输入不在其中。 |
| 当前角色已生效的主题 | `project_open` 选 `from: "applied"`。它只复制已应用的脚本工程；没有脚本时说明情况，不擅自换成空白工程。 |
| 从零开始或试一个样式 | `project_open` 选 `from: "blank"`，或先查询 `presets`，再以 `from: "preset"` 和实际 `preset_id` 打开模板。 |
| 发来的 `.oktheme` | `project_import` 读获准访问的原件，只复制脚本和引用资源，不带入头像、角色设置和布局。包内没有脚本时不能当工程打开。 |
| 同时保留两个设计方案 | `project_clone` 从选定版本另建副本，分别记录工程 ID。同一工程的前后版本才用 `compare_to`。 |

私有工程按当前会话和调用角色隔离，并绑定目标角色卡或角色组。`target_type` 默认 `current`，不传 `target_id`；指定 `card` 或 `group` 才传真实的 `target_id`。`inspect` 的 `targets` 是外观部件，不是角色列表。

<a id="example"></a>
## 跟做一次：把输入栏圆角从 24 dp 调到 8 dp

以下是给 `operit_editor:operit_editor` 的参数对象，不是要粘进主题的内容。`P`、`R0`、`R1` 表示此前回执里的工程 ID、修改前和修改后版本。每次新操作用新的请求号，示例中的请求号不要重复用于下一次制作。

### 1. 看本机支持什么

```json
{"args":["help","theme_studio"]}
```

```json
{"args":["theme_studio","inspect","{\"topic\":\"presets\"}"]}
```

找到 `forest` 才继续。`capabilities.actions` 决定可调用动作；`items` 可能分页。想知道某个动作的参数时，用 `{"args":["help","theme_studio","source_patch"]}` 这样的详细帮助。

### 2. 打开副本，读实际字段

```json
{"args":["theme_studio","project_open","{\"from\":\"preset\",\"preset_id\":\"forest\",\"name\":\"森林 · 小圆角\",\"request_id\":\"forest-open-01\"}"]}
```

记录返回的 `project_id` 为 P、`revision` 为 R0，核对 `target`。如果是接续既有工程，从 `project_show` 取得这些值，不重复打开模板。

```json
{"args":["theme_studio","source_list","{\"project_id\":\"P\",\"expected_revision\":\"R0\"}"]}
```

```json
{"args":["theme_studio","source_read","{\"project_id\":\"P\",\"expected_revision\":\"R0\",\"file\":\"theme.json\",\"view\":\"value\",\"path\":[\"surfaces\",\"composer\",\"shape\"]}"]}
```

`composer` 是输入栏容器，不是输入框文字或发送图标。森林模板的形状为 `rounded`，原半径为 24 dp。其他工程以实际读到的值为准。查约束用 `inspect` 的 `fields`，它不会返回工程当前值：

```json
{"args":["theme_studio","inspect","{\"topic\":\"fields\",\"file\":\"theme.json\",\"path\":[\"surfaces\",\"composer\",\"shape\"]}"]}
```

### 3. 仅修改半径

```json
{"args":["theme_studio","source_patch","{\"project_id\":\"P\",\"expected_revision\":\"R0\",\"request_id\":\"forest-radius-02\",\"file\":\"theme.json\",\"edits\":[{\"op\":\"test\",\"path\":[\"surfaces\",\"composer\",\"shape\",\"type\"],\"value\":\"rounded\"},{\"op\":\"set\",\"path\":[\"surfaces\",\"composer\",\"shape\",\"radius\"],\"value\":8}]}"]}
```

第一项核对形状，第二项只改半径，原有边框和留白保留。定位失败时不要整段覆盖。用真实回执更新 R1；若 `changed: false`，不要假定已经产生了新版本。检查 `source_state` 和 `pending_files`，有未同步文本时先修复。

<a id="resolve-appearance"></a>
### 4. 确认改到了哪里

```json
{"args":["theme_studio","history_diff","{\"project_id\":\"P\",\"from_revision\":\"R0\",\"to_revision\":\"R1\",\"file\":\"theme.json\"}"]}
```

```json
{"args":["theme_studio","validate","{\"project_id\":\"P\",\"expected_revision\":\"R1\",\"level\":\"full\",\"modes\":[\"light\",\"dark\"]}"]}
```

工具调用成功不等于工程有效。检查 `valid`、`checked_modes` 和 `diagnostics`。如果深色看起来没变，按同一视口与输入风格查询：

```json
{"args":["theme_studio","resolve","{\"project_id\":\"P\",\"expected_revision\":\"R1\",\"mode\":\"dark\",\"path\":[\"surfaces\",\"composer\",\"shape\",\"radius\"]}"]}
```

`base` 是公共值，`mode_input` 是套用明暗覆盖后交给脚本的值，`resolved` 是脚本最终返回值。若依次是 `8 → 24 → 24`，检查深色区域覆盖；若是 `8 → 8 → 24`，检查入口脚本。若三者都是 `8`，再核对实际目标、形状类型和预览环境。不要把 `absent` 标明的缺失字段当成数值 0。

对文件卡片，把同一条 `resolve` 命令内的 `path` 改为 `["surfaces","composer.attachment.chip","shape","type"]`。带点的部件 ID 是一个路径段。若 `mode_input` 是 `rounded`，`resolved` 是 `cut`，不要反复写 JSON；查看入口脚本，按用户意图选择[固定切角、保留手选形状或只调宽度](theme_authoring_guide.md#render-priority)。

查加号角度用 `["surfaces","composer.attachment","menuIndicator","rotationDegrees"]`。没有声明角度不等于明确设了 `0`：原生加号默认转 45°。若三层都没有此路径，`resolve` 会报告 `UNKNOWN_FIELD`。先核对键名，再缩短到上一级对象检查。`changed_by_script` 比较的是当前路径下的值，值相同并不能证明脚本没有写这个字段。`resolve` 展示外观数据，不能代替展开菜单查看原生交互。若要改弹出面板位置，查 `["surfaces","attachmentMenu","popupOffset"]`，不要改按钮。

### 5. 让用户看前后对比，然后停下

```json
{"args":["theme_studio","inspect","{\"topic\":\"scenes\"}"]}
```

确认 `native_preview` 和 `chat_images` 可用，且 `chat` 场景包含 `composer`。这个例子只要求把图片给用户看，因此使用 `chat`。

```json
{"args":["theme_studio","preview","{\"project_id\":\"P\",\"expected_revision\":\"R1\",\"compare_to\":\"R0\",\"scene\":\"chat\",\"focus\":\"composer\",\"crop\":\"focus\",\"modes\":[\"light\",\"dark\"],\"delivery\":\"chat\"}"]}
```

按 `frames[].mode`、`side` 和 `revision` 核对图片，不能凭排列顺序猜。`before` 是旧版，`after` 是新版。只预览当前版本时省略 `compare_to`，对应 `current`。

成功后可以告诉用户：“已在「森林 · 小圆角」副本里把输入栏圆角从 24 dp 改为 8 dp，浅色和深色对比图已发到聊天。没有改工作室草稿，也没有应用到角色。” 只有实际收到相应回执时才这样说。下一轮“再圆一点”就沿用 P，重新读取最新版本。

<a id="message-nodes"></a>
## 接手已有脚本时增加消息组件

1. 用 `project_show` 核对版本与入口名，再读实际 JS。查 `module.exports` 引用了哪个对象，不要只搜索字符串 `message:`。检查是否已有 `textDecorators` 和 `adornments`，保留 `render`、原有方法、素材与无关样式。
2. 用 `source_patch` 修改入口文本，不向 `theme.json` 增加 `message`。已有节点时追加到返回数组，核对同级 ID，参见[共存示例](theme_message_adornments.md#coexist)与[可选统计分节点](theme_message_adornments.md#binding)。
3. 按新 `revision` 做 `validate` 的 `full`。`resolve` 对比的是 `Appearance`，所以新增节点后 `resolved` 与原来相同是正常的。再查 `inspect` 的 `scenes`，优先看整个 `chat`，必要时按下例看 AI 消息局部。

```json
{"args":["theme_studio","preview","{\"project_id\":\"P\",\"expected_revision\":\"R1\",\"scene\":\"chat\",\"focus\":\"aiMessage\",\"crop\":\"focus\",\"modes\":[\"light\",\"dark\"],\"delivery\":\"chat\"}"]}
```

AI 气泡的 `focus`、附加节点的 `target` 和外观区域都写 `aiMessage`。看头像或两侧装饰时移除 `focus` 和 `crop`，使用聊天全景。样例不模拟真实网络或思考过程，不能用 `state: "thinking"` 强行切换。`delivery: "chat"` 只表示给用户看，不表示助手已看见。仅需手写代码时，不执行上述命令。

<a id="handoff"></a>
## 用户手动修改后，怎样接着做

用户说“我刚刚又改了几处”时，先确认修改存到了哪里。**助手副本和工作室草稿不会实时双向同步。** 先检查工程和编辑会话：

```json
{"args":["theme_studio","project_show","{\"project_id\":\"P\",\"include\":[\"bindings\",\"files\",\"issues\"]}"]}
```

- `dirty` 是私有副本相对于保存点的状态。`bindings.studio_dirty`、`script_dirty`、`session_dirty` 和 `busy` 描述手机上的编辑与保存情况，两者不能混用。发现用户还没保存时，先让用户保留手改；不要关掉编辑器或替用户放弃修改。
- 用户把手改存到工作室后，从 `studio` 新开副本。若用户已经正式保存了角色的脚本，按用户所指从 `applied` 打开。对比两份工程的相关源码，只移植用户还需要的修改。版本号不同不能直接互换，不能把旧副本整份盖回去。
- 只改浅色时先查 `modes.light` 和公共声明。模式中的同名区域是完整替换，不是逐字段深合并。创建浅色专属区域时，先复制需要保留的公共字段，再改目标字段；不要影响深色。详见[浅深模式](theme_authoring_guide.md#modes)。

<a id="media"></a>
## 一起选图和字体

1. 先列工程内的 `asset_list`，按需用 `asset_info` 查 ID、路径、类型和引用。不要把整个素材库发送给模型。
2. 用 `inspect` 的 `overview` 查看 `capabilities.asset_inputs` 和 `capabilities.attachments`。只使用用户指定且仍获授权的原件。素材导入到副本后，再用 `asset_view` 看单图、编号拼图或 GIF 分镜；字体用 `font_sample` 对比系统字体、缺字及字重。**看样张不需要把字体绑定到主题。**
3. 确认后改引用。若素材和引用必须同时成立，可用一次 `batch_edit` 导入并修改 `theme.json`。脚本中拼接出来的 ID 不一定能静态追踪，删除前检查实际引用和动态风险。见[素材操作](theme_studio_commands.md#assets)。

### 图片要给谁看

| 目的 | `delivery` | 需要的能力 |
| --- | --- | --- |
| 用户在聊天中选择 | `chat` | `capabilities.chat_images` |
| 只让模型看图分析 | `model` | `capabilities.model_images`，也是省略 `delivery` 时的默认要求 |
| 用户和模型对着同一张图修改 | `both` | 两项都为真 |

`preview`、`asset_view` 和 `font_sample` 共用这个规则。模型需要看图时，确认当前会话支持直接图像输入；用户只要看图，不必让他开启模型看图。不要将仅授权在聊天里展示的图片另行发送给模型。预览引用不是原件，也不是永久下载地址。

`preview` 使用前台原生组件和独立样例，不截取真实聊天。`native_preview` 会随前后台状态变化，取景前看 `inspect` 的 `scenes`。可编辑的页面背景多于可自动取景的页面；`pages` 只支持返回的 `page_ids`，不能据此承诺拍到任意设置页。玻璃效果、外部背景、GIF 连续播放及触摸手感仍需到对应界面确认。

<a id="delivery"></a>
## 决定交付到哪里

交付前再读一次 `project_show` 的 `bindings`。如果用户只说“保存一下”而没有说明去向，先确认是保留制作版本、写到工作室，还是让角色正式生效。如果版本或目标已变，先和制作时的记录比较。不要只更新请求里的版本号来消除冲突。

| 用户的需求 | 操作与结果 |
| --- | --- |
| “先放着，下次继续改” | `project_save` 选 `private`，保留制作保存点。不会改工作室或角色。 |
| “放到工作室，我自己接着改” | `project_save` 选 `studio`，核对 `expected_studio_revision`。这会写入绑定目标的工程草稿，**不会生效**。允许保存待修源码，必须告知仍有问题。 |
| “放到角色编辑页，我自己点保存” | `project_stage` 需要匹配的在线编辑会话。核对 `staged: true`、`applied: false`，提醒用户返回主题页保存。没有会话时不能改用正式应用。 |
| “直接应用到这个角色” | 确认目标、版本和双模式检查，用 `project_apply` 预查后按授权提交。只变更该目标的脚本引用；检查 `applied`、`verified`、`changed` 和 `active`。`active: false` 表示没有切换到这个角色。保留回执中的 `rollback_id`（如有）。 |
| “给我一个可以分享的文件” | `project_export` 默认 `neutral`，使用标准偏好与布局。先核对名称、作者、素材和导出范围。导出不等于应用或公开发布。 |

**撤销前先区分要撤哪一层，不明确时再询问。** 恢复制作副本用 `history_list` 找可恢复快照，再 `history_restore`，它生成一个新版本，不影响已经应用的主题。撤回正式应用用原回执的 `rollback_id`、相同工程和目标的当前版本执行 `project_rollback`；仅恢复之前的脚本状态，不恢复无关偏好。记录保留期以 `capabilities.rollback_days` 为准，目标被其他写入替换后不可强行撤回。

涉及角色写入、导出个人资源或删除时，向用户说明实际影响，遵守宿主授权。遇到版本冲突、提交结果未知或外部文件写入不完整时，按[异常处理](theme_studio_commands.md#errors)停止并核对。不要把“很好看”理解成授权保存或应用。
