# LCLP

LCLP 已整理为可发布的 TypeScript 工具库，保留原有 API 名称，并补齐类型声明与文档站。

## 安装

```bash
npm install lclp
```

## 使用

```ts
import LCLP from "lclp";

const type = LCLP.getDataType(123);
const chars = LCLP.removeDupChars("hello world123321");
const pinyin = LCLP.pinyin("吕朝林");

console.log(type, chars, pinyin);
```

## 文档

- 本地开发文档：`npm run docs:dev`
- 构建文档：`npm run docs:build`
- 详细文档入口：docs/index.md

## 构建

```bash
npm install
npm run typecheck
npm run build
```

## 发布

- GitHub Pages：推送到 `master` 后会执行 `.github/workflows/deploy-docs.yml`
- npm：创建 GitHub Release 或手动触发 `.github/workflows/publish-npm.yml`
- npm 发布依赖仓库 Secret：`NPM_TOKEN`

## 按条件查询数据

> this.$LCLP.queryData(dataArray, conditionFunction)
> dataArray：需要查询的数据数组
> conditionFunction：用来判断数据是否符合条件的函数 （(item) => item.age > 25）
> 返回一个满足条件的新的数组，都不满足条件则返回空数组

## 搜索、查询

> this.$LCLP.search(dataList, keyName,keyword);
> 支持全写、简写、全拼、简拼、关键字搜索，
> 返回的是满足条件的的所有数据
> 参数：dataList, keyName, keyword，分别表示 搜索的数据列表、要搜索的属性名、要搜索的关键字

```js
const data = [
  { name: "张三", age: 25, gender: "男", city: "北京" },
  { name: "李四", age: 30, gender: "女", city: "上海" },
  { name: "王五", age: 20, gender: "男", city: "广州" },
  { name: "赵六", age: 35, gender: "女", city: "深圳" },
  { name: "Tom", age: 28, gender: "男", city: "纽约" },
  { name: "Jerry", age: 22, gender: "女", city: "旧金山" },
];
this.$LCLP.search(data, "name", "zs"); // { name: '张三', age: 25, gender: '男', city: '北京' }
```

## 替换指定字符

> this.$LCLP.replaceString(str, oldSubStr, newSubStr, isReplaceAll);
> str: 字符串数据
> oldSubStr: 要替换的字符串
> newSubStr：要替换为的新字符串
> isReplaceAll：是否全部替换（可选，默认为`false`替换第一个）true 全部替换

```js
const str = "hello world, world";
this.$LCLP.replaceString(str, "world", "vue", false); // hello vue, world
this.$LCLP.replaceString(str, "world", "vue", true); // hello vue, vue
```

## 排序（支持：数字、字母、时间排序）

> this.$LCLP.sortByKey(dataList, keyName, isAsc);
> dataList:要排序的数据列表
> keyName:排序依据的属性名
> isAsc:是否为升序排列 如果为`true`，则按升序排列；如果为`false`，则按降序排列
> 支持：数字、字母、时间排序
> 注意：时间排序支持对不同时间格式的字符串进行排序 如：YYYY-MM-DD HH:mm:ss 或 YYYYMMDDHHmmss，也支持系统时间格式

```js
const data = [
  { name: "Tom", age: 28, birthday: "1993-01-01" },
  { name: "Jerry", age: 22, birthday: "1999-05-10" },
  { name: "Alice", age: 32, birthday: "1989-11-22" },
  { name: "Bob", age: 30, birthday: "1991-07-05" },
];

const sortedData1 = this.$LCLP.sortByKey(data, "birthday", true);
// 结果：
[
  { name: "Alice", age: 32, birthday: "1989-11-22" },
  { name: "Bob", age: 30, birthday: "1991-07-05" },
  { name: "Tom", age: 28, birthday: "1993-01-01" },
  { name: "Jerry", age: 22, birthday: "1999-05-10" },
];
```

## 字节格式化

> this.$LCLP. fmtByte(bytes);
> bytes: 字节 如：1024
> 返回一个数组，数组元素分别是`['大小', '单位', '大小及单位']`

```js
this.$LCLP.fmtByte(1024); // [1, 'KB', '1.00 KB']
```

## 循环置换数组元素

> this.$LCLP.shuffleArray(_arr_, index);
> arr: 数组
> index: 下标
> 作用：指定下标，让它及它后面的元素放在最前面，让它之前的元素移到数组尾部，实现循环置换的目的

```js
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let newArr = this.$LCLP.shuffleArray(arr, 5); // [6, 7, 8, 9, 1, 2, 3, 4, 5]
```

## 预览图片

> **this**.$LCLP.createScaleImage(url)
> url: 图片地址

```js
this.$LCLP.createScaleImage(
  "https://file.iviewui.com/images/image-demo-10.jpg",
);
```
