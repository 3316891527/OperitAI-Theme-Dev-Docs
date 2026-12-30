# 主题工作室命令速查

[协作示例](theme_collaboration.md#example) · [工程](#project) · [源码](#sources) · [素材](#assets) · [校验与预览](#preview) · [历史](#history) · [交付](#delivery) · [异常](#errors)

以下按用途列出 32 个动作。它们属于宿主 `theme_studio` 命令组，不是 `.oktheme` 字段、Shell 命令或主题脚本函数。本机没有返回的动作不要尝试调用。

## 命令入口与能力查询

在支持包工具的对话里激活 `operit_editor`，再调用 `operit_editor:operit_editor`。若使用 `package_proxy`，完整调用如下：

```json
{"tool_name":"operit_editor:operit_editor","params":{"args":["help","theme_studio"]}}
```

下文的 `args` 都放在 `params` 内。`["help","theme_studio","preview"]` 查单项用法，`["--json","help","theme_studio","preview"]` 查结构化帮助。调用动作时，`args` 是字符串数组；第三项必须是**单个 JSON 对象序列化后的字符串**，不能传裸对象、把字段拆成多个参数或加自然语言 `query` 顶层参数。没有正文的查询可省略第三项。

在 Operit 工具脚本中可使用同一宿主接口，下例应放在异步函数中，不属于主题 JS：

```js
const body = { topic: "fields", file: "theme.json", path: ["surfaces", "composer", "shape"] };
const fields = await Tools.SoftwareSettings.exec(["theme_studio", "inspect", JSON.stringify(body)]);
```

| 动作 | 查询内容 |
| --- | --- |
| `inspect` | 不指定 `topic` 时读 `overview`。`capabilities` 给出 `actions`、预览与图片能力、输入来源、输出类型及限制；`api_version` 是命令版本，`script_api_version` 是主题脚本版本。 |

- `targets` 查外观 ID 及 `writable`、`compatibility_only` 等标记；`fields` 按 `file` 和 `path` 查类型、单位、约束和可选值。`target` 按条目 ID 精确过滤，`query` 是正文内的搜索条件。
- `settings` 只列脚本可读键和类型，不返回实际值。`presets` 查模板 ID，`scenes` 查取景组合，`formats` 查素材格式，`limits` 查预算，`examples` 查本机动作示例。不要照搬示例 ID。
- 支持 `limit` 的查询可指定每页 1–50 项。续读时保留查询条件，把 `next_cursor` 原样传给 `cursor`。出现 `CURSOR_STALE` 时重新开始该查询。对象路径用字符串数组，数组下标用从 0 开始的整数，`"composer.send"` 这样的 ID 整体占一段。

### 版本与请求号

- 查询既有工程用 `project_id`。读取后继续编辑时用 `expected_revision` 固定所读版本。写入既有工程及交付操作必传 `project_id`、`expected_revision`、`request_id`；新开、导入、克隆也要独立的 `request_id`。
- 版本是宿主返回的不透明标识，不加一、不猜测、不跨目标借用。写入后读回实际 `revision`。保存点或外部交付不一定改变工程版本。
- 同一次操作原样重试才可沿用原请求号。修改参数、改换目标或从 `dry_run: true` 转为正式提交，都要新请求号。请求正文严格校验，拒绝重复键、未声明字段和 `__operit_` 保留字段。

<a id="project"></a>
## 工程与绑定

| 动作 | 关键参数和判断 |
| --- | --- |
| `project_list` | 按目标列可访问的 `projects`。查看 `applied_available`、`studio_revision`；找归档副本可加 `include_archived: true`。 |
| `project_open` | `from` 选 `applied`、`studio`、`blank` 或 `preset`；仅 `preset` 传 `preset_id`。每次新请求创建私有副本。 |
| `project_show` | `include` 可选 `bindings`、`files`、`assets`、`issues`、`history`。查看 `entry`、`revision`、`source_state`、`pending_files`、`target_changed` 及绑定快照。 |
| `project_clone` | `project_id` 指向来源，必填新 `name`；可用 `revision` 选历史版本。返回新工程 ID，不继承历史。 |
| `project_import` | `from` 是获准读取的 `.oktheme` 原件描述对象。只复制工程和引用资源，核对 `imported_files`、`ignored_sections`。 |
| `project_delete` | 仅归档私有副本，查看 `recover_until`。不会移除用户的工作室草稿、已应用的脚本或原文件。 |

<a id="sources"></a>
## 源码与批量编辑

| 动作 | 关键参数和判断 |
| --- | --- |
| `source_list` | 查 `files`、`entry` 和 `pending`。`theme.json` 是工程 `manifest.json` 的 `appearance` 视图；二者不是独立副本。JS 入口按清单取，不假设一定是 `assets/main.js`。 |
| `source_read` | `file` 必填。`view: "text"` 含待修原文；`canonical` 读上次同步值；`value` 只读 JSON 子树，配 `path`，不与行号或游标混用。原文按 `start_line`、`end_line` 读取，行号从 1 开始，包含首尾；续读用游标，不重复带行号。 |
| `source_patch` | 指定 `file` 和顺序执行的 `edits`。结构编辑用 `test`、`set`、`remove`、`insert`；文本编辑用唯一的 `replace_text` 或校验原文的 `replace_lines`。同一组不能混用，JS 只能用文本编辑。 |
| `source_write` | 覆盖整个指定视图，`text` 或 `from` 二选一。先完整读回并保留原稿。只在明确保留待修原文时使用 `keep_invalid: true`；检查 `valid`，不能把保存原文当成同步成功。 |
| `batch_edit` | `steps` 最多 16 步；每步只有 `action`、`params`。可用源码写入或补丁、素材导入、替换、移动、删除及目录编辑。不嵌套，不在子步骤传版本、请求号或 `keep_invalid`。只在最终通过后整体写入。 |

`replace_text` 传 `old` 和 `new`，原文必须只出现一次。`replace_lines` 还要 `start_line`、`end_line`，`old` 要与整段行内容一致。`test` 和 `set` 使用 `path` 与 `value`，`insert` 另传数组 `index`，`remove` 只需要 `op` 和 `path`。

`manifest.json` 不能在同一批里与 `theme.json` 或素材映射一起改。先修复待同步源码。`check: "full"` 需要 `validate` 权限；确认 `capabilities.batch_checks`。下面只展示 `batch_edit` 的**正文**，实际调用时整体序列化为第三项。`P`、`R`、`ATT` 均需换成回执值，字体 ID 和工程路径须未被占用。

```json
{
  "project_id": "P",
  "expected_revision": "R",
  "request_id": "font-pair-01",
  "steps": [
    {"action":"asset_import","params":{"items":[{"asset_id":"softFont","path":"assets/fonts/soft.ttf","from":{"kind":"attachment","id":"ATT"}}]}},
    {"action":"source_patch","params":{"file":"theme.json","edits":[{"op":"set","path":["typography","family"],"value":"asset:softFont"}]}}
  ],
  "check": "full"
}
```

此例修改公共字体；已有模式或局部样式仍可覆盖它。若用户只要求看样张，**不要执行第二步**。先导入副本，再用 `font_sample`。

<a id="assets"></a>
## 素材与原件

| 动作 | 关键参数和判断 |
| --- | --- |
| `asset_list` | 按 `folder`、`recursive`、`kind` 或 `query` 筛选工程素材，只取元数据。 |
| `asset_info` | 指定 `asset_id`，核对尺寸、格式、字体信息、引用与 `usage`。动态脚本引用为 `unknown` 时不能判断未使用。 |
| `asset_import` | `items` 每项含 `from` 和 `path`，可指定 `asset_id`。路径是工程内的 `assets/...`，不是原件地址。导入后按返回的 ID 引用。 |
| `asset_view` | `asset_ids` 配合 `layout`：`single` 单图可指定 `time_ms`，`gallery` 生成编号拼图，`filmstrip` 给一个 GIF 指定 `frames`。按 `tiles` 对照 ID、时间和矩形。 |
| `font_sample` | `asset_ids` 传字体 ID，可用 `text`、`sizes_sp`、`weights`、`modes` 和 `compare_system` 对照。结合 `coverage`、`missing_glyphs` 与警告判断，系统补字不等于原字体包含该字。 |
| `asset_replace` | `asset_id` 加新原件 `from`，保留 ID 和工程路径。新格式必须与路径匹配。 |
| `asset_move` | `asset_id` 加新 `path`，ID 保持不变。移动后复核 JS 中手写的资源路径。 |
| `asset_delete` | `asset_ids` 加 `dry_run: true` 先查引用和阻塞原因。先处理引用，不能确认的风险交给用户决定。实际删除仅作用于副本，不删除原件。 |
| `folder_edit` | `op` 选 `create`、`move`、`delete`，传 `path`，仅移动时加 `to`。只删空目录，不动 `assets` 根。移动后用 `source_list` 确认入口。 |

原件按 `inspect` 的 `capabilities.source_inputs` 或 `asset_inputs` 选择。`attachment` 用 `capabilities.attachments` 中本次获准的 `id`；仅素材可用 `image`，把原件记录的 `image_id` 作为 `id`，不要用预览图 ID。附件只在对应会话和调用角色下可见；过期或原文件被清理时，请用户重新提供。

`android` 传获准读取的 `path`，`content` 传有相应授权的 `uri`，`sandbox` 传 `sandbox:/mnt/data/文件名` 形式的 `uri`，限本机目录下直接可读的普通文件。不要从预览、附件标签或会话文本猜设备路径。文件大小、解码像素和格式分别受限，见[资源规则](theme_authoring_guide.md#assets)。

<a id="preview"></a>
## 校验、诊断与原生预览

| 动作 | 关键参数和判断 |
| --- | --- |
| `validate` | `level: "syntax"` 检查语法，可指定 `file`；`static` 检查工程、资源并编译脚本，不执行；`full` 实际在 QuickJS 求值，默认浅深两种模式。只有 `full` 接受模式、视口和输入风格。看 `valid`、`checked_modes` 和诊断，不只看调用是否成功。 |
| `resolve` | 必填单个 `mode`，`path` 从外观根开始，不加 `appearance`。对照 `base`、`mode_input`、`resolved`、`changed_by_script` 和 `absent`，定位是哪一层改变了值。 |
| `preview` | 必填 `scene`，按需指定 `focus`、`state`、`popup`、`modes` 和 `delivery`。`crop: "focus"` 需要焦点。`compare_to` 传同一工程的旧版本，按 `frames` 判断版本和明暗，不用真实聊天作样本。 |

按 `inspect` 的 `scenes` 核对现场组合。`chat` 可看消息与输入栏，`components` 可看按钮、设置卡等，`navigation` 可看导航，`pages` 必传 `page_id`，例如 `page.aiChat`。只有 `pages` 传 `page_id`。`state` 必须属于该焦点，如 `composer` 的 `filled`；`popup` 只用于支持它的聊天或页面场景。

`input_style` 取 `classic` 或 `agent`。自定义 `viewport` 需同时给 `width_dp`、`height_dp`、`density`、`font_scale`，不要用像素替代 dp。`time_ms` 控制 GIF 采样时刻，不是动画录制。`rect_px` 按左、上、宽、高表示。图片通路与可见范围见[素材与预览](theme_collaboration.md#media)。

**消息附加组件。** `validate` 的 `full` 可发现脚本运行或节点声明错误，`resolve` 的 `path` 只查 `Appearance`，不能查 `message.adornments`。消息取景用 `aiMessage` 或 `userMessage`；`aiMessage` 可配合 `state: "expanded"`。`aiAvatar`、`userAvatar` 和节点 ID 都不是取景焦点，检查头像请看聊天全景。不能把 `msg.aiState` 的键当作预览 `state`。见[已有工程的修改与取景](theme_collaboration.md#message-nodes)。

<a id="history"></a>
## 历史记录

| 动作 | 关键参数和判断 |
| --- | --- |
| `history_list` | 查看 `entries` 的 `revision`、`parent`、`kind`、`label` 和 `restorable`，区分编辑、保存、应用及恢复记录。 |
| `history_diff` | `from_revision` 必填，`to_revision` 默认当前版。可按 `file`、`path` 缩小范围；JSON 看结构，JS 看文本，素材看元数据。 |
| `history_restore` | 传当前 `expected_revision` 和要恢复的 `revision`，生成新工程版本。保留期内可用于恢复归档副本，不负责撤回已应用主题。 |

<a id="delivery"></a>
## 保存、交接与外部写入

调用 `project_show` 时指定 `include: ["bindings"]`，从**同一工程**的回执中取版本。`revision` 用于 `expected_revision`，`bindings.target_revision` 用于 `expected_target_revision`，不能拿工程版本代替角色版本。

| 动作 | 在工程写入参数之外还需要什么 |
| --- | --- |
| `project_save` | `destination: "private"` 创建保存点，可加 `label`；`studio` 还要 `expected_studio_revision`，传最新 `bindings.studio_revision`，无草稿时用宿主返回的 `absent`。不应用到角色。 |
| `project_stage` | `expected_target_revision` 和 `expected_session_revision`，后者来自 `bindings.session_revision`。只暂存到在线编辑会话，没有此版本时不要调用。 |
| `project_apply` | `expected_target_revision`。可传 `dry_run: true` 查看影响；如传 `preview_id`，必须是同会话、同工程、同版本且符合当前生效环境的原生预览。只更新绑定目标的脚本引用。 |
| `project_rollback` | `expected_target_revision` 和原应用回执里的 `rollback_id`。先 `dry_run`，正式撤回后核对 `restored`、`verified` 和目标。 |
| `project_export` | `expected_target_revision`、`name`、`author`、`destination`。默认 `profile: "neutral"`；`target` 还带角色偏好、布局及关联媒体，需要明确授权。 |

例如只预查导出范围，下面是 `project_export` 的正文。`T` 代表真实目标版本，名称与署名由作者决定。

```json
{
  "project_id": "P",
  "expected_revision": "R",
  "expected_target_revision": "T",
  "request_id": "export-plan-01",
  "name": "森林 · 小圆角",
  "author": "示例作者",
  "profile": "neutral",
  "destination": {"kind":"artifact","filename":"Forest.oktheme"},
  "dry_run": true
}
```

核对 `included`、`excluded`、`private_resources`，也要检查工程本身是否带有不适合分享的图片或字体。预查不会生成文件。正式导出时另用新请求号，移除 `dry_run` 或设为 `false`，核对 `exported`、`verified` 与实际返回的 `uri`。`artifact` 只传单个 `.oktheme` 文件名，返回 `artifact_id`；`content` 必须使用用户已授权读写的外部文档 URI。不要自行拼接下载地址。

<a id="errors"></a>
## 常见异常

| 现象或代码 | 下一步 |
| --- | --- |
| `REVISION_CONFLICT`、`PATCH_TEST_FAILED`、`PATCH_NOT_FOUND`、`PATCH_AMBIGUOUS` | 重新读工程、原文和差异，确认是否仍该修改。文本补丁用唯一原文或精确行段，不全局替换。 |
| `SOURCE_PENDING`、`VIEW_CONFLICT` | 查看待修文件的 `text` 和诊断。先修未同步的视图，不能用 `canonical` 假装手改已经生效。批处理看 `step_index`，补丁看 `edit_index`。 |
| `EDITOR_DIRTY`、`STUDIO_CONFLICT`、`SESSION_CONFLICT`、`TARGET_CONFLICT` | 保留用户编辑，复查目标和绑定版本。用户保存了另一版时先选择正确的起点。 |
| `SESSION_UNAVAILABLE`、`PREVIEW_HOST_UNAVAILABLE`、`SCENE_UNAVAILABLE` | 区分缺少角色编辑会话、应用不在前台、场景或焦点不支持。需要时请用户打开相应界面，重新查能力。 |
| `PREVIEW_STALE`、`IMAGE_INPUT_UNAVAILABLE`、`IMAGE_DELIVERY_FAILED` | 重新确认版本、环境、图片用途与通路。不要拿旧图代替新结果，也不要把展示给用户等同于模型已看图。 |
| `PERMISSION_DENIED`、`SOURCE_UNAVAILABLE`、`NO_STUDIO_PROJECT` | 说明缺少的授权、原件或工程。不能改用其他角色、文件或权限绕过。 |
| `REQUEST_ID_REUSED`、`COMMIT_UNKNOWN`、`partial_output: true` | 核对请求号和原请求，检查目标或输出文件实际状态。提交状态未知时保留原请求号，不能换号重写。外部文档可能不完整，不能当成成功导出的文件交付。 |
