# API 一览

## local

本地存储工具对象。

```ts
import LCLP from "lclp";

LCLP.local.set("user", { id: 1, name: "张三" });
const user = LCLP.local.get<{ id: number; name: string }>("user");
LCLP.local.del("user");
LCLP.local.clear();
```

## getDataType

```ts
LCLP.getDataType(123); // Number
LCLP.getDataType([]); // Array
```

## removeDupChars

```ts
LCLP.removeDupChars("hello world123321"); // helo wrd123
```

## removeDuplicates

```ts
LCLP.removeDuplicates([1, 2, 3, 2, 3, 4]); // [1, 2, 3, 4]
```

## deepRemoveDuplicates

```ts
LCLP.deepRemoveDuplicates([
  { name: "apple", color: "red" },
  { color: "red", name: "apple" },
  { name: "banana", color: "yellow" },
]);
```

## onFullView / offFullView

```ts
LCLP.onFullView();
LCLP.offFullView();
```

## getRandom

```ts
LCLP.getRandom(10, 100);
```

## DBCText

```ts
const title = document.querySelector("h1");
const description = document.querySelector("p");

LCLP.DBCText(title);
LCLP.DBCText([title, description]);
```

## debounceDelay / debounceInstant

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

```ts
LCLP.fmtNum(200000); // 200,000
LCLP.fmtNum(1234567.89); // 1,234,567.89
```

## timePass

```ts
LCLP.timePass(Date.now() - 3600000); // 1 小时前
```

## getTimeDiff

```ts
LCLP.getTimeDiff(
  new Date("2022-01-01 00:00:00").getTime(),
  new Date("2022-12-30 23:59:59").getTime(),
);
```

## pinyin

```ts
LCLP.pinyin("吕朝林"); // ['lvchaolin', 'lcl']
```

## findItemByProp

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

```ts
const result = LCLP.search(
  [
    { name: "吕朝林", id: 1 },
    { name: "张三", id: 2 },
    { name: "李四", id: 3 },
  ],
  "name",
  "lcl",
);
```

## replaceString

```ts
LCLP.replaceString("hello world", "world", "typescript");
LCLP.replaceString("a-b-c", "-", "/", true);
```

## sortByKey

```ts
const list = [
  { name: "B", score: 80 },
  { name: "A", score: 95 },
];

LCLP.sortByKey(list, "score", true);
LCLP.sortByKey(list, "name", false);
```

## fmtByte

```ts
LCLP.fmtByte(1048576); // [1, 'MB', '1 MB']
```

## shuffleArray

```ts
LCLP.shuffleArray([1, 2, 3, 4, 5], 2); // [3, 4, 5, 1, 2]
```

## createScaleImage

```ts
LCLP.createScaleImage("https://example.com/demo.jpg");
```
