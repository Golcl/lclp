# 快速开始

## 安装

```bash
npm install lclp
```

## 在 TypeScript 中使用

```ts
import LCLP from "lclp";

const result = LCLP.getTimeDiff(
  new Date("2022-01-01 00:00:00").getTime(),
  new Date("2022-12-30 23:59:59").getTime(),
);

console.log(result.year, result.month, result.day);
```

## 在 JavaScript 中使用

```js
import LCLP from "lclp";

const list = LCLP.removeDuplicates([1, 2, 2, 3, 4]);
console.log(list);
```

## Vue 2 全局挂载

```ts
import Vue from "vue";
import LCLP from "lclp";

Vue.prototype.$LCLP = LCLP;
```

组件中：

```ts
export default {
  mounted() {
    console.log(this.$LCLP.getDataType("123"));
  },
};
```

## Vue 3 全局挂载并保留类型提示

```ts
import { createApp } from "vue";
import App from "./App.vue";
import LCLP, { type LCLPInstance } from "lclp";

const app = createApp(App);

app.config.globalProperties.$LCLP = LCLP;

declare module "vue" {
  interface ComponentCustomProperties {
    $LCLP: LCLPInstance;
  }
}

app.mount("#app");
```

在 `<script setup lang="ts">` 中使用：

```ts
import { getCurrentInstance } from "vue";

const instance = getCurrentInstance();
const LCLP = instance?.appContext.config.globalProperties.$LCLP;

const chars = LCLP?.removeDupChars("hello world123321");
console.log(chars);
```

## 常见使用示例

### 拼音搜索

```ts
import LCLP from "lclp";

const users = [
  { name: "吕朝林", id: 1 },
  { name: "张三", id: 2 },
  { name: "李四", id: 3 },
];

console.log(LCLP.search(users, "name", "lcl"));
console.log(LCLP.search(users, "name", "zhang"));
```

### 复杂数组去重

```ts
import LCLP from "lclp";

const list = [
  { name: "apple", color: "red" },
  { color: "red", name: "apple" },
  { name: "banana", color: "yellow" },
];

console.log(LCLP.deepRemoveDuplicates(list));
```

### 大图预览

```ts
import LCLP from "lclp";

const preview = LCLP.createScaleImage("/images/demo.jpg");
console.log(preview);
```
