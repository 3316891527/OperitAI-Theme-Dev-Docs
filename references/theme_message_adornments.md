# 消息附加组件：从一个时间标签到矢量徽章

想在气泡旁加一行「已读」、在头像下显示输入状态，或用路径画一颗星？把 `adornments(context, msg)` 写在 **JS 入口的 `message` 对象**中。它同步返回一组非交互的原生组件，不会把文案写进消息、模型上下文或聊天记录。

[最小脚本](#quick) · [定位](#anchor) · [文字与时间](#binding) · [实时状态](#states) · [容器与占位](#layout) · [几何和路径](#shape) · [预算](#limits) · [排错](#check)

| 想改变什么 | 应该用什么 | AI 侧名称 |
| --- | --- | --- |
| 现有气泡的填色、圆角或头像外形 | `render(context)` 返回的 `surfaces`，或 `theme.json` | `aiMessage`、`aiAvatar` |
| 正文里已经存在的引号、强调或标题 | [`message.textDecorators(context)`](theme_script_api.md#聊天正文文字装饰器) | 规则 `type: "aiMessage"`，用 `name` 标识 |
| 原来不存在的时间、徽章、分隔线 | `message.adornments(context, msg)` | 节点 `target: "aiMessage"` 或 `"aiAvatar"`，用 `id` 标识 |
| 预览时只看 AI 气泡 | 工作室 `preview` 的聊天场景 | `focus: "aiMessage"`，需要时配合 `crop: "focus"` |

<a id="quick"></a>
## 先让一个时间标签出现

下面是完整的 CommonJS 入口。保留原主题外观，把 AI 消息的记录时间放在气泡朝聊天区中央的一侧，底边略微上移。只用记录时间，便于用旧消息确认位置。

```js
module.exports = {
  apiVersion: 1,
  render(context) { return context.appearance; },
  message: {
    adornments(context, msg) {
      return [{
        id: "clock", type: "text", target: "aiMessage",
        position: "innerSide", alignment: "bottom", gap: 6, offset: { y: -2 },
        text: msg.messageTime(),
        style: { fontSize: 10, color: context.colors.onSurface, opacity: 0.7 }
      }];
    }
  }
};
```

在工作室的源码区导入 `.js` 或编辑清单 `entry` 指向的文件，在聊天场景看样例。想保留已有工程时，先保存副本，**不要把完整示例覆盖在已有入口上**。`message` 和 `render` 同级，不是 `render` 返回对象里的字段，也不写进 `theme.json`。没有单独的可视化节点编辑面板。

- 从[附加文字示例](message-adornments.js)开始：两侧时间、视觉已读、草稿、AI 活动与统计。
- 从[星轨示例](message-adornment-layout.js)开始：路径、行列、背景、描边、圆环和自适应分隔线。两份都是独立入口，不依赖外部素材。

<a id="coexist"></a>
## 给已有主题追加功能

同一个 `message` 对象里可以同时有 `textDecorators` 和 `adornments`，也可以只有其中一个。已有 `adornments` 时，把新节点追加到原返回数组；不要再写第二个同名方法。用函数组合时，在同一文件内把 `msg` 传给辅助函数。

```js
function receipt(msg) {
  return {
    id: "receipt", type: "text", target: "userMessage",
    position: "innerSide", alignment: "bottom", gap: 5,
    text: msg.replyState({ sent: "已发送", read: "已读" })
  };
}

module.exports = {
  apiVersion: 1,
  render: context => context.appearance,
  message: {
    textDecorators(context) {
      return [{ name: "emphasis", type: "aiMessage", match: { markdown: "emphasis" },
        style: { color: context.colors.primary } }];
    },
    adornments(context, msg) {
      return [receipt(msg), {
        id: "activity", type: "text", target: "aiAvatar", position: "bottom", gap: 4,
        text: msg.aiState({
          idle: msg.messageTime(), connecting: "连接中", thinking: "思考中",
          writing: "输入中", executingTool: "调用工具"
        })
      }];
    }
  }
};
```

宿主按 `render → textDecorators → adornments` 求值。两个可选方法拿到的是同一份冻结输入，不是 `render` 的返回值。若三处要用同一强调色，抽出 `accent(context)` 共同调用。不要指望在 `render` 返回新色板后，`adornments` 里的 `context.colors` 随之被改写。

<a id="anchor"></a>
## 定位：先选锚点，再选方向

根节点必填 `id`、`type`、`target`、`position` 和对应类型的内容。`alignment` 默认 `center`。子节点由父容器排列，不能再写 `target`、`position`、`alignment`、`gap` 或 `offset`。

| `target` | `position` | `alignment` |
| --- | --- | --- |
| `userAvatar`、`aiAvatar` | `top`、`bottom` | `start`、`center`、`end` |
| `userMessage`、`aiMessage` | `top`、`bottom` | `start`、`center`、`end` |
| `userMessage`、`aiMessage` | `innerSide`、`outerSide` | `top`、`center`、`bottom` |

两侧都在气泡**外面**。通常从左向右排版时：

```text
[AI 头像]  outerSide  [AI 消息]  innerSide
                    innerSide  [用户消息]  outerSide  [用户头像]
```

`innerSide` 朝聊天区中央，`outerSide` 朝头像或屏幕边缘。左右关系随 RTL 镜像。`gap` 预留 0–32 dp；`offset: { x, y }` 两轴各 −24 至 24 dp，正 x 永远向右，正 y 向下，均默认 0。偏移只能在局部可用空间内微调，不能越过正文或头像。需要留白先用 `gap`。

多个根节点不是一个横排容器。同一侧按声明顺序纵向排列；在 `bottom` 放两个文字，想让每行上方各留 4 dp，就各写 `gap: 4`。想让它们在同一行，改用一个 `row`。分片长消息的顶部跟首个有气泡的片段，底部及侧面跟末个有气泡的片段。

优先把短状态放头像下，把统计放气泡下。头像附加内容宽度最多 96 dp；气泡每个侧栏连间距最多取可用宽度的四分之一且不超过 144 dp，仍受实际布局约束。头像关闭、普通 Cursor 没有头像或该段本来没有头像时，不会为主题补造头像。希望两种风格都能看到时，用消息锚点。

<a id="binding"></a>
## 文字、时间和统计

`msg` 是构造展示绑定的只读对象，不是当前消息。主题求值时先保存模板，原生界面在显示时才填值。换一条消息、收到流式增量、时钟走动都不要求重存脚本或逐条运行 JS。

| 需求 | 正确表达式 |
| --- | --- |
| 固定文案 | `text: "已读"`，每条有锚点的消息都会显示，不表示状态变化 |
| 单个值 | `text: msg.roleName`，字段不加括号 |
| 生成时间 | `text: msg.completedAt("HH:mm", "Asia/Shanghai")` |
| 角色与用量 | ``text: msg.text`${msg.roleName} · ${msg.totalTokens} tokens` `` |
| 根据输入状态换文案 | `text: msg.userState({ idle: msg.messageTime(), draft: "有草稿" })` |

`msg.text` 是 JavaScript 标签模板，反引号直接跟在标签后。普通反引号、`+` 和 `String(msg.roleName)` 都会试图在 JS 求值时把绑定变成字符串，不能使用。模板插值可以是绑定或已经算好的字符串、数字、布尔值。不要手写内部片段数组，也不能对 `msg.tps` 做数值运算或用 `if (msg.roleName)` 判断是否有值。

**缺值时隐藏的是整个 `text` 节点**。例如角色名与 TPS 放在同一个模板里，如果记录没有有效输出耗时，连角色名也不会显示。希望角色名保留，就用两个子节点，把分隔符和单位放进可选的那一个：

```js
// 放在 adornments(context, msg) 内，返回的对象可直接加入根数组。
const usage = {
  id: "usage", type: "row", target: "aiMessage", position: "bottom",
  alignment: "start", gap: 4, spacing: 4,
  children: [
    { id: "name", type: "text", text: msg.roleName },
    { id: "speed", type: "text", text: msg.text`· ${msg.tps} TPS` }
  ]
};
```

### 时间方法

| 方法 | 显示来源 |
| --- | --- |
| `msg.messageTime()` | 该条记录的时间戳，适合旧消息 |
| `msg.sentAt()` | 该条消息关联的请求发出时间，不是点按钮的本地时刻 |
| `msg.completedAt()` | 原生「生成时间」使用的完成时间；中断也可能记录，不代表成功 |
| `msg.currentTime()` | 设备当前时间；即使挂在旧消息上也会走动，不是历史时间 |

四个方法都接受 `(format, timeZone)`。默认 `HH:mm` 和 `system`。七种格式：`HH:mm`、`HH:mm:ss`、`hh:mm a`、`MM-dd HH:mm`、`yyyy-MM-dd`、`yyyy-MM-dd HH:mm:ss`、`iso`。`iso` 输出含偏移的 ISO 8601 时间。可传 `UTC` 或设备识别的 IANA 时区，如 `Asia/Shanghai`。格式、时区不合法会报诊断。当前时间共用宿主时钟，含秒的格式和 `iso` 按秒刷新，其余按分钟刷新。

### 消息字段

| 绑定 | 含义 |
| --- | --- |
| `msg.roleName` | 该条 AI 消息保存的角色名，适用于群聊和历史记录，不是全局用户名 |
| `msg.modelName`、`msg.provider` | 记录中的模型名与服务商 |
| `msg.inputTokens`、`msg.outputTokens`、`msg.cachedInputTokens` | 该请求的输入量、输出量、缓存命中的输入量 |
| `msg.totalTokens` | 输入加输出；缓存已含在输入中，不重复加 |
| `msg.cacheHitRate` | 缓存输入量除以总输入量，结果已含百分号 |
| `msg.tps` | 输出量乘 1000 除以输出毫秒数，保留一位小数；单位由作者添加 |
| `msg.waitDuration`、`msg.outputDuration` | 等待首包和输出耗时，已带原生时间单位 |

不补造旧记录没有的值，不把全部为零的未知统计当成真实用量。启用新主题会让已有记录重新按模板展示，不批量改写历史。原生消息信息开关与附加节点互相独立；两处同时声明时间会同时出现。

### 文字样式

`style` 可选。`fontSize` 6–32 sp，默认 11；`weight` 整数 1–1000，默认 400；`letterSpacing` −2 至 8 sp，默认 0；`fontStyle` 为 `normal` 或 `italic`。`color` 用 `#RRGGBB` 或 `#AARRGGBB`，默认主题次级前景色；`opacity` 为 0–1，默认 1。文字单行显示，空间不足时省略。不要把正文装饰器的 `colorGradient` 或区域的 `textStyle` 直接搬到这里。

<a id="states"></a>
## 状态映射：选择文案，不读取原文

状态方法接收非空对象，键按需选择。宿主自动切换，不用轮询或写 `if`。分支值可用字面文字、普通绑定、时间或 `msg.text` 模板，不能再嵌套另一个状态选择器。未声明分支时隐藏该文字，不自动改用 `idle`。同一节点各分支共用 `style`，不能把样式、数组或容器作为分支返回。

| 方法与侧别 | 可用键 | 判断方式 |
| --- | --- | --- |
| `msg.userState`，用户消息或用户头像 | `idle`、`draft`、`queued`、`sending` | 当前会话最新用户挂载点。优先级为发送、草稿、队列、空闲。草稿指未发送的文字或附件，不表示正在打字 |
| `msg.aiState`，AI 消息或 AI 头像 | `idle`、`processing`、`connecting`、`thinking`、`writing`、`executingTool`、`processingToolResult`、`summarizing`、`executingPlan` | 只标记活跃回复，分别对应空闲、处理、连接、思考、输出、工具执行、处理结果、总结和执行计划。其他记录用空闲分支 |
| `msg.replyState`，用户消息或用户头像 | `sent`、`read` | 最新可关联请求尚未观察到回复时可显示 `sent`；同会话同一请求开始回复时为 `read`。关联不足或有歧义时隐藏 |

`read` 是沉浸式视觉提示，不是网络送达、真实阅读或成功回执。不用下一条恰好是 AI 消息或有 `completedAt` 来推测。不是每次请求都有思考过程；首个内容片段出现前，聊天界面也可能尚无可见 AI 头像。若想在发送时就有反馈，优先把 `sending` 放在用户侧。

主题拿不到草稿文字、附件内容、聊天正文、思考原文、工具名、参数、结果或错误详情。不要给主题添加读取原文、注入上下文、执行工具或处理点击的代码。

<a id="layout"></a>
## 用容器做一枚会自动收起的徽章

下面是完整入口。AI 思考或输出时，消息下方出现带圆角背景的状态文字，底部的线与文字等宽；其他状态下整枚徽章消失。把 `idle: msg.messageTime()` 加入映射，空闲时就能改为显示时间。

```js
module.exports = {
  apiVersion: 1,
  render: c => c.appearance,
  message: {
    adornments(c, msg) {
      const ink = c.colors.onSurface;
      return [{
        id: "live", type: "column", target: "aiMessage", position: "bottom",
        alignment: "start", gap: 4, alignItems: "center", spacing: 2,
        padding: { start: 8, end: 8, top: 4, bottom: 4 },
        style: { fillColor: c.mode === "dark" ? "#2452B8A8" : "#183C887B", radius: 10 },
        children: [
          { id: "phase", type: "text", style: { color: ink, fontSize: 11 },
            text: msg.aiState({ thinking: "思考中", writing: "正在输入…" }) },
          { id: "line", type: "shape", shape: "rect", width: "matchParent", height: 1,
            style: { gradient: { stops: [{ offset: 0, color: ink }, { offset: 1, color: "#00000000" }] } } }
        ]
      }];
    }
  }
};
```

| 节点 | 能否独立挂载 | 在父容器内 | 必要字段，另加 `type`、`id` |
| --- | --- | --- | --- |
| `text` | 可以 | 可以 | `text` |
| `row` | 可以 | 可以 | `children` 数组，按阅读方向横排 |
| `column` | 可以 | 可以 | `children` 数组，从上往下排列 |
| `shape` | 可以 | 可以 | `shape`、尺寸、`style`；路径还要 `pathData` |
| `spacer` | 不可以 | 可以 | `size`，不接受 `style` 或 `children` |

只有 `row` 和 `column` 有 `children`。文字放进 `row.children` 就能横排，不要写 `row: true`。容器按内容收紧，不能用 `weight`、`fillMaxWidth`、`box`、绝对坐标或点击回调。布局字段都写在容器本身，与 `style` 同级。

- `alignment` 决定整个根节点相对于锚点的位置。`alignItems` 决定子节点在交叉方向的对齐，默认 `center`：`row` 选 `top/center/bottom`，`column` 选 `start/center/end`。
- `gap` 管外部；`spacing` 管相邻可见子节点间距，0–32 dp；`padding` 管容器内部四边 `start/top/end/bottom`，各 0–48 dp。未写的间距为 0。
- `spacer.size` 为 0–64 dp，横排占宽，竖排占高。它也算一个子节点：`spacing: 3` 时，两个文字之间放一个 `size: 6` 的占位，总距离是 `3 + 6 + 3 = 12 dp`。
- 容器 `style` 使用 `fillColor` 或 `fillGradient` 作背景，另可设 `radius`、`strokeColor`、`strokeWidth`、`opacity`。容器透明度作用于内部内容和背景。没有填充时背景透明。

<a id="match"></a>
### 让分隔线跟随内容，不让它决定内容尺寸

`matchParent` 仅用于 `rect`、`ellipse`、`path`，只匹配**直接父容器内部**由其他可见内容决定的交叉轴尺寸，不包含父容器的 `padding`。另一轴仍用数字。

| 父容器 | 合法的子图形尺寸 | 适合什么 |
| --- | --- | --- |
| `column` | `width: "matchParent", height: 1` | 与最宽内容等宽的横线 |
| `row` | `width: 1, height: "matchParent"` | 与最高内容等高的竖线 |

先移除缺值文字及空容器，再按剩余节点计算间距。只剩 `spacer`、依赖 `matchParent` 的图形，或两者都没有时，容器不会留下背景、`padding` 或 `gap`。**固定尺寸的圆点、星形不会跟着旁边的文字消失**。希望整组收起时，按上例使用状态文字和跟随它的线；希望图案常驻就用固定尺寸。

<a id="shape"></a>
## 几何图形和局部矢量路径

这不是 `surfaces[id].shape` 的裁剪对象，也不是 `layers` 里的绘图层。这里的图形要占据实际位置，尺寸是 dp，不写比例 `bounds`。没有独立的 `line` 或 `divider` 节点，直分隔线用细矩形，斜线和曲线用 `path`。

| `shape` | 尺寸 | 用法 |
| --- | --- | --- |
| `rect` | `width` 0.5–256，`height` 0.5–128 | 直角矩形、渐变条，`style.radius` 可做圆角 |
| `ellipse` | 同上 | 椭圆；宽高相等时为圆 |
| `circle` | `size` 0.5–128，表示直径 | 固定大小，不写 `width` 或 `height` |
| `path` | 同矩形 | `pathData` 与可选的 `viewport` |

图形 `style` 中，`color` 和 `gradient` 二选一；也能只描边。容器背景对应 `fillColor` 和 `fillGradient`。两者都用[标准渐变结构](theme_foundation_extensions.md#渐变)，支持线性、径向和 2–16 个严格递增且覆盖 0 到 1 的停点。容器和矩形的圆角 `radius` 为 0–64 dp。`opacity` 为 0–1，默认 1。`strokeWidth` 为 0–16 dp，指定 `strokeColor` 时默认 1 dp；图形至少有填充或有效描边。

```js
// 可直接放进一个 row 的 children。两个圆使用相同的直径。
const circles = [
  { id: "ring", type: "shape", shape: "circle", size: 8,
    style: { strokeColor: "#22C55E", strokeWidth: 1 } },
  { id: "dot", type: "shape", shape: "circle", size: 8,
    style: { color: "#22C55E" } }
];
```

<a id="path"></a>
### 用 JavaScript 生成路径

`pathData` 接受 SVG 的 `d` 属性内容，不是整个 `<svg>` 文档、素材 ID 或 Canvas 回调。先在 JS 中算出局部路径，交给宿主绘制。下面是完整入口，改 `polygon(6)` 的边数即可换图形。辅助函数里的普通模板字符串只拼接已算出的数字，没有消息绑定，所以不需要 `msg.text`。

```js
function polygon(sides) {
  const points = [];
  for (let i = 0; i < sides; i++) {
    const a = 2 * Math.PI * i / sides - Math.PI / 2;
    points.push(`${12 + 10 * Math.cos(a)},${12 + 10 * Math.sin(a)}`);
  }
  return `M${points.join(" L")} Z`;
}

module.exports = {
  apiVersion: 1,
  render: c => c.appearance,
  message: {
    adornments(c, msg) {
      return [{
        id: "seal", type: "row", target: "aiMessage", position: "top",
        alignment: "start", gap: 3, spacing: 4,
        children: [
          { id: "hex", type: "shape", shape: "path", width: 14, height: 14,
            viewport: { width: 24, height: 24 }, pathData: polygon(6),
            style: { strokeColor: c.colors.primary, strokeWidth: 1.2 } },
          { id: "name", type: "text", text: msg.roleName, style: { weight: 600 } }
        ]
      }];
    }
  }
};
```

- `viewport` 是图形自己的坐标系，默认 24 × 24，显式指定时两项均为有限正数。这与 `context.viewport` 的窗口尺寸不同。上例用 24 × 24 坐标设计，在 14 × 14 dp 槽内等比居中显示。越界裁剪，靠边描边要留余量。
- 以 `M` 或 `m` 起笔，支持 `M L H V C S Q T A Z` 和对应小写相对形式。坐标必须有限，弧线半径非负，两个标志分别是 `0` 或 `1`。`Z` 闭合路径。
- 无需把路径登记为图片素材。同一主题会话复用相同路径的解析结果，不按消息重建。绘制复杂图形仍有成本，尤其在大量消息滚动时；重复图案优先复用路径，只改尺寸和配色。

<a id="limits"></a>
## ID、复用与预算

`id` 是模板身份，不是消息 ID。以英文字母开头，之后可用英文字母、数字、`_` 和 `-`，总长 1–64。**同级唯一**：两个不同的 `row` 可以各有一个 `time`；一个 `row` 内放两次同一对象时要分配不同 ID。不要用时间戳或随机数做模板身份。

| 项目 | 上限或规则 |
| --- | --- |
| 一次 `adornments()` 的返回数组 | 最多 12 个根节点；所有根和后代共 48 个，每个容器最多 12 个直接子节点，最多嵌套 3 层容器 |
| 单个文字 | 每个表达式最多 33 段；计入状态各分支合计最多 96 段、字面量 256 个 UTF-16 代码单元；解析后最多 1024 个，超长不显示 |
| 脚本和结果 | 单文件 JS 64 KiB，序列化后的附加组件结果 128 KiB，JSON 深度 16 层。另见[通用预算](theme_authoring_guide.md#limits) |
| `pathData` | 不另设单条路径字符数、路径指令数或所有路径的指令总数上限，仍计入脚本、结果及执行预算。SVG 素材文件的元素上限不套用到内联路径 |

一个 `column` 包含一个 `row` 和一条横线，`row` 再含一个圆点和一段文字，总数是 `1 + 1 + 1 + 1 + 1 = 5`。按返回树的实际位置计数，不是每个容器各 48 个，也不是整个 `main.js` 只能定义 48 个对象。绑定片段、状态分支、已有外观图层和历史消息条数不占这个节点数。

<a id="check"></a>
## 工作室预览和排错

先用固定 `text: "示例"` 放到 `aiMessage` 的 `bottom`，确认有锚点，再换真实绑定、移到目标位置、加入容器。这比同时修改路径、状态和坐标更容易定位问题。

| 现象 | 检查顺序 |
| --- | --- |
| 语法检查通过但没有组件 | 检查真正的 JS 入口和同级 `message`，再做 `validate` 的 `full`。`resolve` 只返回外观，不会列出节点或分支值 |
| 预览看不到「输入中」 | 原生样例默认空闲，用户侧回执示例为 `read`。只有 `writing` 的节点此时理应隐藏。可在副本临时加 `idle: "输入中"` 预览长度，交付前去掉；不能据此声称验证了实时切换 |
| AI 侧锚点报错或头像不出现 | 头像用 `aiAvatar`，气泡用 `aiMessage`，`target` 与 `surfaces` 同名。检查该侧头像开关和布局；缺头像时不会多占一列 |
| 时间固定、统计整行消失 | 分清记录时间与 `currentTime()`；检查是否缺 `completedAt`、角色名、Token 或耗时。可选数据拆成独立的 `text` |
| 图案或分隔线消失 | 查看路径数据、视口、描边和透明度；检查 `matchParent` 方向及是否还存在独立可见内容。侧栏放不下时优先移到气泡下，而不是用大偏移硬挤 |
| `msg` 强制转换报错或 `Wrong message side` | 拼接用标签模板；所有后代继承根节点侧别，不能在 AI 根下嵌用户状态。按诊断中的节点 `id`、`children` 和字段逐层找 |

使用[工作室命令](theme_studio_commands.md#preview) 预览时，先用 `scene: "chat"` 看全景，避免裁掉头像或气泡外的装饰。只看消息时，`focus` 与 `target` 同名，写 `userMessage` 或 `aiMessage`。头像和自定义节点 ID 不能单独取景。预览的 `state` 不能设置为 `thinking`、`writing` 等消息分支。`time_ms` 控制 GIF，不修改消息时间。预览用样例数据，不读取真实聊天。

交付前区分：通过源码校验、看到样例布局、实际观察到状态切换，是三件不同的事。需要确认动态效果时，用一条普通回复与一条保留历史数据的消息对照即可。不要索取草稿或思考原文来验证状态。

[返回能力索引](theme_capabilities.md) · [类型声明](oktheme.d.ts) · [机器清单](capabilities.json) · [协作开发](theme_collaboration.md)
