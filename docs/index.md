# LCLP

一个偏前端场景的 TypeScript 工具库，覆盖字符串与数组处理、按字段分组/排序、拼音搜索、时间格式化、全屏控制和大图预览。

## 特性

- 完整 TypeScript 类型声明，导入后可直接获得参数与返回值提示
- 保留原有 API 名称，便于从旧版 JS 平滑迁移
- 内置中文转拼音与拼音模糊搜索
- 同时提供数据工具与浏览器 DOM 工具

## 安装

```bash
npm install lclp
```

## 快速示例

```ts
import LCLP from "lclp";

const text = LCLP.removeDupChars("hello world123321");
const groups = LCLP.classifyByProperty(
  [
    { name: "张三", role: "admin" },
    { name: "李四", role: "user" },
  ],
  "role",
);
const pinyin = LCLP.pinyin("吕朝林");

console.log(text);
console.log(groups);
console.log(pinyin);
```

## 文档入口

- [快速开始](/guide/getting-started)
- [API 一览](/api/)
