# API 一览

## local

> 本地存储工具对象，用于对 `localStorage` 做统一读写。

- **作用**：快速完成浏览器本地缓存的新增、读取、删除和清空。
- **方法签名**：`set<T>(key: string, value: T)`、`get<T>(key: string)`、`del(key: string)`、`clear()`。
- **支持方法**：`set(key, value)`、`get(key)`、`del(key)`、`clear()`。
- **返回类型**：`set`、`del`、`clear` 返回 `void`，`get<T>` 返回 `T | null`。
- **返回说明**：`get` 在取到数据时返回解析后的值，未命中时返回 `null`。
- **参数值示例**：`key` 可以传 `"token"`、`"userInfo"`，`value` 可以传对象、数组、字符串、数字等可序列化数据。
- **适用场景**：适合保存登录信息、用户配置、列表筛选条件等浏览器本地缓存。
- **注意事项**：仅适用于浏览器环境，且 `value` 需要能被 `JSON.stringify` 正常序列化。

```ts
import LCLP from "lclp";

LCLP.local.set("user", { id: 1, name: "张三" });
const user = LCLP.local.get<{ id: number; name: string }>("user");
LCLP.local.del("user");
LCLP.local.clear();
```

## getDataType

> 获取任意数据的原始类型名称。

- **参数类型**：`value: unknown`
- **参数说明**：任意值。
- **返回类型**：`string`
- **返回说明**：返回 `Number`、`String`、`Array`、`Object`、`Null`、`Undefined` 等字符串。
- **参数值示例**：可以传 `123`、`"abc"`、`[]`、`{}`、`null`、`undefined`、`new Date()`。
- **适用场景**：适合做运行时类型判断、通用工具函数封装和调试输出。
- **注意事项**：返回的是原始类型名字符串，不是 TypeScript 静态类型。

```ts
LCLP.getDataType(123); // Number
LCLP.getDataType([]); // Array
```

## removeDupChars

> 对字符串按出现顺序去重，保留第一次出现的字符。

- **参数类型**：`str: string`
- **参数说明**：要处理的字符串。
- **返回类型**：`string`
- **返回说明**：去重后的新字符串。
- **参数值示例**：`"aabbcc"`、`"hello world"`、`"112233"`。
- **适用场景**：适合做字符清洗、关键词去重、简单文本预处理。
- **注意事项**：按单个字符处理，不会按单词分组。

```ts
LCLP.removeDupChars("hello world123321"); // helo wrd123
```

## removeDuplicates

> 对简单类型数组去重，适合数字、字符串、布尔值等场景。

- **参数类型**：`arr: readonly T[]`
- **参数说明**：简单类型数组。
- **返回类型**：`T[]`
- **返回说明**：去重后的新数组。
- **参数值示例**：`[1, 1, 2, 3]`、`["a", "a", "b"]`、`[true, false, true]`。
- **适用场景**：适合标签去重、枚举值整理、基础列表去重。
- **注意事项**：对象和数组这类引用类型应优先使用 `deepRemoveDuplicates`。

```ts
LCLP.removeDuplicates([1, 2, 3, 2, 3, 4]); // [1, 2, 3, 4]
```

## deepRemoveDuplicates

> 对对象数组、数组嵌套对象等复杂数据进行深度去重。

- **参数类型**：`arr: readonly T[]`
- **参数说明**：复杂类型数组。
- **返回类型**：`T[]`
- **返回说明**：按内容去重后的新数组，即使对象属性顺序不同也能识别为同一项。
- **参数值示例**：`[{ id: 1, name: "A" }, { name: "A", id: 1 }]`、`[[1, 2], [1, 2]]`。
- **适用场景**：适合接口返回对象列表去重、复杂配置项去重。
- **注意事项**：内部是按内容序列化比较，函数、DOM 节点这类特殊值不适合作为去重对象内容。

```ts
LCLP.deepRemoveDuplicates([
  { name: "apple", color: "red" },
  { color: "red", name: "apple" },
  { name: "banana", color: "yellow" },
]);
```

## onFullView / offFullView

> 控制浏览器进入全屏和退出全屏。

- **参数类型**：无参数。
- **参数说明**：无。
- **返回类型**：`void`
- **返回说明**：无，直接触发浏览器全屏相关 API。
- **参数值示例**：直接调用 `LCLP.onFullView()` 和 `LCLP.offFullView()` 即可。
- **适用场景**：适合大屏展示、图片预览、视频播放。
- **注意事项**：全屏能力受浏览器权限限制，部分环境需要用户交互后才允许触发。

```ts
LCLP.onFullView();
LCLP.offFullView();
```

## getRandom

> 生成一个包含最小值和最大值边界的随机整数。

- **参数类型**：`min: number, max: number`
- **参数说明**：`min` 为最小值，`max` 为最大值。
- **返回类型**：`number`
- **返回说明**：返回 `min` 到 `max` 之间的随机整数。
- **参数值示例**：`(1, 10)`、`(0, 100)`、`(100, 10)`。
- **适用场景**：适合随机抽样、验证码、测试数据生成。
- **注意事项**：如果 `min` 大于 `max`，函数内部会自动纠正边界顺序。

```ts
LCLP.getRandom(10, 100);
```

## DBCText

> 让元素在双击时自动选中全部文本。

- **参数类型**：`element: HTMLElement | null | undefined | Array<HTMLElement | null | undefined>`
- **参数说明**：单个 DOM 元素，或由多个 DOM 元素组成的数组。
- **返回类型**：`void`
- **返回说明**：无，调用后为目标元素绑定双击事件。
- **参数值示例**：`document.querySelector(".title")`、`[inputRef.value, textRef.value]`。
- **适用场景**：适合代码块、标题、文本内容快速复制。
- **注意事项**：传入 `null` 或 `undefined` 不会报错，但也不会绑定事件。

```ts
const title = document.querySelector("h1");
const description = document.querySelector("p");

LCLP.DBCText(title);
LCLP.DBCText([title, description]);
```

## debounceDelay / debounceInstant

> 生成防抖函数，避免高频触发时重复执行逻辑。

- **参数类型**：外层函数无参数；返回后的执行函数类型为 `<TArgs extends unknown[]>(callback: (...args: TArgs) => void, wait: number, ...args: TArgs) => void`
- **参数说明**：先调用 `debounceDelay()` 或 `debounceInstant()` 获取包装函数，再传入回调函数、等待时间和回调参数。
- **返回类型**：`<TArgs extends unknown[]>(callback: (...args: TArgs) => void, wait: number, ...args: TArgs) => void`
- **返回说明**：返回一个可复用的防抖执行函数。
- **执行差异**：`debounceDelay` 是延迟执行，`debounceInstant` 是首次立即执行。
- **参数值示例**：`wait` 常传 `300`、`500`；`callback` 可以是搜索请求、输入校验、窗口尺寸计算函数。
- **适用场景**：适合输入框搜索、窗口 resize、表单校验。
- **注意事项**：需要先保存返回的包装函数，再在事件里重复调用它。

```ts
const debounceDelay = LCLP.debounceDelay();
const debounceInstant = LCLP.debounceInstant();

debounceDelay(
  (value: string) => {
    console.log("delay", value);
  },
  300,
  "keyword",
);

debounceInstant(() => {
  console.log("instant");
}, 300);
```

## throttleDelay / throttleInstant

> 生成节流函数，限制一段时间内的执行频率。

- **参数类型**：外层函数无参数；返回后的执行函数类型为 `<TArgs extends unknown[]>(callback: (...args: TArgs) => void, wait: number, ...args: TArgs) => void`
- **参数说明**：先调用 `throttleDelay()` 或 `throttleInstant()` 获取包装函数，再传入回调函数、等待时间和回调参数。
- **返回类型**：`<TArgs extends unknown[]>(callback: (...args: TArgs) => void, wait: number, ...args: TArgs) => void`
- **返回说明**：返回一个可复用的节流执行函数。
- **执行差异**：`throttleDelay` 是延迟触发一次，`throttleInstant` 是立即执行后进入冷却时间。
- **参数值示例**：`wait` 常传 `200`、`500`、`1000`；`callback` 可以是滚动监听、拖拽更新、按钮点击处理函数。
- **适用场景**：适合滚动事件、鼠标移动、拖拽回调、高频点击防护。
- **注意事项**：同样应复用同一个节流包装函数，否则无法形成真正节流。

```ts
const throttleDelay = LCLP.throttleDelay();
const throttleInstant = LCLP.throttleInstant();

throttleDelay(() => {
  console.log("delay throttle");
}, 500);

throttleInstant(() => {
  console.log("instant throttle");
}, 500);
```

## classifyByProperty

> 根据对象数组中某个字段的值进行分组。

- **参数类型**：`arr: readonly T[], prop: K`，其中 `T extends Record<PropertyKey, unknown>`，`K extends keyof T`
- **参数说明**：数组和要分组的字段名。
- **返回类型**：`Record<string, T[]>`
- **返回说明**：一个对象，键为分组值，值为对应分类后的数组。
- **参数值示例**：`arr` 可以是用户列表、订单列表；`prop` 可以传 `"gender"`、`"status"`、`"type"`。
- **适用场景**：适合按状态分组、按分类聚合、按类型拆分数据。
- **注意事项**：分组键最终会被转成字符串，因此 `1` 和 `"1"` 会落到同一组键名下。

```ts
const result = LCLP.classifyByProperty(
  [
    { name: "John", gender: "male" },
    { name: "Sarah", gender: "female" },
    { name: "Bob", gender: "male" },
  ],
  "gender",
);
```

## fmtNum

> 给数字添加千分位分隔符。

- **参数类型**：`num: number | string`
- **参数说明**：数字或数字字符串。
- **返回类型**：`string`
- **返回说明**：格式化后的字符串。
- **参数值示例**：`200000`、`1234567.89`、`"987654321"`。
- **适用场景**：适合金额展示、统计面板、报表数字显示。
- **注意事项**：该函数只做格式化展示，不会做数值合法性校验。

```ts
LCLP.fmtNum(200000); // 200,000
LCLP.fmtNum(1234567.89); // 1,234,567.89
```

## timePass

> 根据时间戳计算距离现在的大概时间描述。

- **参数类型**：`timestamp: number`
- **参数说明**：过去时间的毫秒时间戳。
- **返回类型**：`string`
- **返回说明**：返回如“1 秒前”“5 分钟前”“2 天前”“1 月前”这类中文文案。
- **参数值示例**：`Date.now() - 5000`、`Date.now() - 3600000`、`new Date("2024-01-01").getTime()`。
- **适用场景**：适合消息时间、人动态、日志列表。
- **注意事项**：该函数面向“过去时间”，如果传未来时间会按绝对差值计算，语义上可能不符合预期。

```ts
LCLP.timePass(Date.now() - 3600000); // 1 小时前
```

## getTimeDiff

> 计算两个时间戳之间的时间差。

- **参数类型**：`date1: number, date2?: number`
- **参数说明**：`date1` 和 `date2` 都是毫秒时间戳，第二个参数默认取当前时间。
- **返回类型**：`{ year: string; month: string; day: string; hour: string; minute: string; second: string }`
- **返回说明**：返回一个包含 `year`、`month`、`day`、`hour`、`minute`、`second` 的对象，值都补齐为两位字符串。
- **参数值示例**：`(startTime, endTime)`、`(createTime)`。
- **适用场景**：适合倒计时拆分、时长展示、统计时间差。
- **注意事项**：这里的年和月是按固定毫秒数粗略换算，不是按自然月历精确计算。

```ts
LCLP.getTimeDiff(
  new Date("2022-01-01 00:00:00").getTime(),
  new Date("2022-12-30 23:59:59").getTime(),
);
```

## pinyin

> 把中文转换成拼音结果，便于做搜索或索引。

- **参数类型**：`str: string`
- **参数说明**：中文字符串。
- **返回类型**：`[full: string, short: string]`
- **返回说明**：长度为 2 的数组，第一个值是全拼，第二个值是简拼。
- **参数值示例**：`"李明"`、`"重庆火锅"`、`"A1测试"`。
- **适用场景**：适合通讯录检索、中文首字母筛选、拼音索引构建。
- **注意事项**：是通用映射结果，不处理多音字上下文纠正。

```ts
LCLP.pinyin("李明"); // ['liming', 'lm']
```

## findItemByProp

> 按照指定属性值查找数组中的某一项。

- **参数类型**：`data: readonly T[], prop: K, value: T[K]`，其中 `T extends Record<string, unknown>`，`K extends keyof T`
- **参数说明**：对象数组、属性名、属性值。
- **返回类型**：`{ item: T; index: number } | null`
- **返回说明**：查到时返回 `{ item, index }`，查不到返回 `null`。
- **参数值示例**：`(users, "id", 2)`、`(products, "code", "SKU-001")`。
- **适用场景**：适合在列表中按 id、编码、状态值查找单项。
- **注意事项**：比较方式是严格相等 `===`，类型不一致时不会命中。

```ts
const found = LCLP.findItemByProp(
  [
    { id: 1, name: "apple" },
    { id: 2, name: "banana" },
  ],
  "id",
  2,
);
```

## search

> 对数组中的某个字段做模糊搜索，支持中文、拼音全拼和拼音首字母。

- **参数类型**：`dataList: readonly T[], keyName: K, keyword: string`，其中 `T extends Record<string, unknown>`，`K extends keyof T`
- **参数说明**：数据数组、要搜索的字段名、关键字。
- **返回类型**：`T[]`
- **返回说明**：所有匹配项组成的新数组。
- **功能特点**：适合通讯录、人员选择、下拉筛选等场景。
- **参数值示例**：`(users, "name", "李")`、`(users, "name", "liming")`、`(users, "name", "lm")`。
- **适用场景**：适合中文姓名搜索、带拼音联想的筛选框。
- **注意事项**：当 `keyword` 为空字符串或只包含空格时，会直接返回原数组副本。

```ts
const result = LCLP.search(
  [
    { name: "李明", id: 1 },
    { name: "张三", id: 2 },
    { name: "李四", id: 3 },
  ],
  "name",
  "lm",
);
```

## replaceString

> 替换字符串中的指定内容。

- **参数类型**：`str: string, oldSubStr: string, newSubStr: string, isReplaceAll?: boolean`
- **参数说明**：原字符串、要替换的旧内容、替换后的新内容、是否全部替换。
- **返回类型**：`string`
- **返回说明**：替换后的新字符串。
- **默认行为**：最后一个参数不传时默认只替换第一次出现的内容。
- **参数值示例**：`("hello world", "world", "ts")`、`("a-b-c", "-", "/", true)`。
- **适用场景**：适合文案替换、模板文本处理、路径或分隔符转换。
- **注意事项**：这里按普通文本替换，不支持正则语法。

```ts
LCLP.replaceString("hello world", "world", "typescript");
LCLP.replaceString("a-b-c", "-", "/", true);
```

## sortByKey

> 按对象数组中的某个字段排序。

- **参数类型**：`dataList: readonly T[], keyName: K, isAsc?: boolean`，其中 `T extends Record<string, unknown>`，`K extends keyof T`
- **参数说明**：数组、字段名、是否升序。
- **返回类型**：`T[]`
- **返回说明**：排序后的新数组。
- **支持类型**：支持数字、普通字符串、`Date` 对象，以及常见时间字符串格式的排序。
- **参数值示例**：`(list, "score", true)`、`(list, "name", false)`、`(orders, "createTime", true)`。
- **适用场景**：适合表格排序、列表默认排序、按时间或分数字段整理数据。
- **注意事项**：该函数会返回新数组，不会直接修改原始传入数组。

```ts
const list = [
  { name: "B", score: 80 },
  { name: "A", score: 95 },
];

LCLP.sortByKey(list, "score", true);
LCLP.sortByKey(list, "name", false);
```

## fmtByte

> 把字节数转换成更易读的容量表示。

- **参数类型**：`bytes: number`
- **参数说明**：字节数。
- **返回类型**：`[number, string, string]`
- **返回说明**：一个数组，依次为数值、单位、完整字符串，例如 `[1, 'MB', '1 MB']`。
- **参数值示例**：`1024`、`1048576`、`5368709120`。
- **适用场景**：适合文件大小展示、上传提示、存储统计。
- **注意事项**：当传入 `0` 或小于等于 `0` 的值时，会返回 `[0, "B", "0 B"]`。

```ts
LCLP.fmtByte(1048576); // [1, 'MB', '1 MB']
```

## shuffleArray

> 按指定下标对数组做循环平移。

- **参数类型**：`arr: readonly T[], index: number`
- **参数说明**：原数组和起始下标。
- **返回类型**：`T[]`
- **返回说明**：重新排列后的新数组。
- **功能特点**：常用于轮播、队列轮转、顺序重排这类场景。
- **参数值示例**：`([1, 2, 3, 4, 5], 2)`、`(["A", "B", "C"], 1)`。
- **适用场景**：适合轮播列表重排、当前项前置、数组循环位移。
- **注意事项**：负数下标也能使用，函数内部会自动归一化索引。

```ts
LCLP.shuffleArray([1, 2, 3, 4, 5], 2); // [3, 4, 5, 1, 2]
```

## createScaleImage

> 创建一个可缩放、可拖拽、可关闭的大图预览层。

- **参数类型**：`src: string`
- **参数说明**：图片地址。
- **返回类型**：`HTMLDivElement`
- **返回说明**：返回插入到页面中的预览层节点。
- **功能特点**：适合图片查看、详情放大和资源预览场景。
- **参数值示例**：`"/images/demo.png"`、`"https://example.com/demo.jpg"`。
- **适用场景**：适合商品图预览、相册查看、附件图片放大。
- **注意事项**：需要在浏览器 DOM 环境中使用，调用后会立即把预览层插入到 `document.body`。

```ts
LCLP.createScaleImage("https://example.com/demo.jpg");
```
