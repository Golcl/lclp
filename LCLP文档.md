# LCLP 使用文档

## 全局引入VUE2

> main.js:

```js
import LCLP from "@/util/lcl.vue.js";
Vue.prototype.$LCLP = LCLP; //  自己封装的函数
```

> vue 组件中使用：

```js
let t = "123";
this.$LCLP.getDataType(t); //获取数据类型
```

## 全局引入VUE3

> main.ts：

```js
//  引入 封装的 LCLP --自己封装的函数
import LCLP from './utils/lcl.vue';
app.config.globalProperties.$LCLP = LCLP; // 将 LCLP 变量注册到全局配置属性上
declare module 'vue' {
  interface ComponentCustomProperties {
    $LCLP: object
  }
}
```

> .vue组件中：

```vue
import {getCurrentInstance} from 'vue'; // vue引入getCurrentInstance const
instance = getCurrentInstance(); const LCLP =
instance.appContext.config.globalProperties.$LCLP; // 自己封装的函数
LCLP.removeDupChars('hello world123321');// 字符串去重
```

## 本地存储

> local：本地存储对象

| 方法                   | 描述       |     |
| ---------------------- | ---------- | --- |
| local. set(key, value) | 存值、修改 |     |
| local. get(key)        | 取值       |     |
| local. del(key)        | 删除       |     |
| local. clear()         | 清空存储器 |     |

## 获取数据类型

> this.$LCLP.getDataType(o);
> o : 需要获取类型的数据
> 返回的是改数据的 数据类型

```js
let o = 123;
this.$LCLP.getDataType(o); // Number
```

## 字符串去重

> this.$LCLP.removeDupChars(str)
> str: 需要去重的字符串

```js
let char = this.$LCLP.removeDupChars("hello world123321");
console.log(char); // helo wrd123
```

## 数组去重 (简单类型)

> this.$LCLP.removeDuplicates(arr)
> arr：简单类型的数组[1,2,3,4,5,6,6]

```js
let arr = this.$LCLP.removeDuplicates([1, 2, 3, 4, 2, 3, 4, 5]);
console.log(arr); //[1, 2, 3, 4, 5]
```

## 数组去重（复杂深度去重）

> this.$LCLP.deepRemoveDuplicates(arrList)
> arrList: 复杂类型的数组

```js
    let arrList = [
          { name: 'apple', color: 'red' },
          { name: 'orange', color: 'orange' },
          { name: 'apple', color: 'red' },
          { name: 'banana', color: 'yellow' },
          { name: 'orange', color: 'orange' },
        ];
        let arr = this.$LCLP.deepRemoveDuplicates(arrList);
        console.log(arr);
        //[{"name":"apple","color":"red"},
           {"name":"orange","color":"orange"},
           {"name":"banana","color":"yellow"}]

```

## 开启浏览器全屏显示

```js
this.$LCLP.onFullView();
```

## 关闭浏览器全屏显示

```js
this.$LCLP.offFullView();
```

## 生成随机数

> this.$LCLP.getRandom(min, max);
> 生成一个最小值为min ,最大值为max之间的一个随机数
> min: 最小值
> max最大值
> 返回的是一个 min ~max之间的随机数

```js
let min = 10;
let max = 100;
this.$LCLP.getRandom(min, max); // 10 ~ 100 之间的一个随机数
```

## 开启双击元素选中全部文本

> this.$LCLP.DBCText(el); / this.$LCLP.DBCText([le2,le3,le4]);
> 可以使该元素双击选中全部文本
> el: 参数是获取的一个 DOM元素 ,可以是一个元素，也可以是[el1,el2,el3....]多个
> 调用后在页面双击该元素即可将该元素的文本全部选中

```js
//1、 单个使用方法如：
let el = this.$refs.h2;
this.$LCLP.DBCText(el);
// 2、多个使用方法如：
let le2 = this.$refs.h2;
let le3 = this.$refs.h3;
let le4 = this.$refs.h4;
this.$LCLP.DBCText([le2, le3, le4]);
```

## 防抖(延迟执行) 常用

> this.$LCLP.debounceDelay(); //(延迟执行) 常用
> this.$LCLP.debounceInstant();//(立即执行)
> 返回的是一个防抖的函数，
> 得到防抖函数后需传两个参数：fn：需要防抖执行的回调函数，time:延迟时间
> 延迟执行与立即执行使用方法一致
> 注意：最好是在该组件的data下得到这个返回的函数

```js
//-----------------------------延迟执行
const debounceDFn = this.$LCLP.debounceDelay(); //(延迟执行) 常用
const fn = () => {
  console.log("防抖执行的函数");
};
debounceDFn(fn, 2000); // 调用防抖（延迟）
//-----------------------------立即执行
const debounceIFn = this.$LCLP.debounceInstant(); //(立即执行) 注意：这里需要传两个参数 fn 和 time
const fn = () => {
  console.log("防抖执行的函数");
};
debounceIFn(fn, 2000); // 调用防抖（立即） 注意：这里需要传两个参数 fn 和 time
```

## 节流阀

> this.$LCLP.throttleDelay();//(延迟执行) 常用
> this.$LCLP.throttleInstant();//(立即执行)
> 返回的是一个节流阀的函数，
> 重要：得到节流阀函数后需传两个参数：fn：需要节流阀执行的回调函数，time:延迟时间
> 延迟执行与立即执行使用方法一致
> 注意：最好是在该组件的data下得到这个返回的函数

```js
//-----------------------------延迟执行
const throttleDFn = this.$LCLP.throttleDelay(); //(延迟执行) 常用
const fn = () => {
  console.log("节流阀执行的函数");
};
debounceDFn(fn, 2000); // 调用节流阀（延迟）
//-----------------------------立即执行
const throttleIFn = this.$LCLP.throttleInstant(); //(立即执行) 注意：这里需要传两个参数 fn 和 time
const fn = () => {
  console.log("节流阀执行的函数");
};
debounceIFn(fn, 2000); // 调用节流阀（立即） 注意：这里需要传两个参数 fn 和 time
```

## 数据分类（按对象的某一个属性）

> this.$LCLP.classifyByProperty(arr, prop);
> 返回的是一个分类好的对象，有几种类型就有多少属性，每个属性的值就是该类的数据
> arr：是需要分类的数组数据
> prop：属性名，按照这个属性名进行分类

```js
//  数据分类
const arr = [
  { name: "John", age: 25, gender: "male" },
  { name: "Sarah", age: 30, gender: "female" },
  { name: "Bob", age: 20, gender: "male" },
  { name: "Mike", age: 35, gender: "male" },
  { name: "Emily", age: 28, gender: "female" },
];
const result = this.$LCLP.classifyByProperty(arr, "gender");
console.log(result); // 是一个分类好的对象如下：
/*  {
    "male": [
        {"name": "John","age": 25,"gender": "male"},
        {"name": "Bob","age": 20,"gender": "male"},
        {"name": "Mike","age": 35,"gender": "male"}
    ],
    "female": [
        {"name": "Sarah","age": 30,"gender": "female" },
        {"name": "Emily","age": 28,"gender": "female"}
    ]
   }
*/
```

## 数字每三位加一个逗号

> this.$LCLP.fmtNum(number);
> number：一个数字 如200000
> 返回的是：200,000

```js
let number = 200000;
this.$LCLP.fmtNum(number); //200,000
```

## 获取大概过去多长时间

> this.$LCLP.timePass(o);
> o： 时间 毫秒
> 返回的是：1小时前、1天前、1月前、1年前...

```js
let o = Date.now() - 3600000; //  Date.now() 表示当前的时间 毫秒
console.log(this.$LCLP.timePass(o)); // 1小时前
```

## 计算两个时间戳的时间差

> this.$LCLP.getTimeDiff(date1, date2);
> date1：时间1 毫秒
> date2：时间2 毫秒
> 返回的是一个对象

```js
const date1 = new Date("2022-01-01 00:00:00").getTime();
const date2 = new Date("2022-12-30 23:59:59").getTime();
this.$LCLP.getTimeDiff(date1, date2)
// 返回结果如下（表示相差时间）：
{
    "year": "00", // 年
    "month": "12", // 月
    "day": "03",// 日
    "hour": "23",// 时
    "minute": "59",// 分
    "second": "59"// 秒
}
```

## 中文转拼音

> this.$LCLP.pinyin(str);
> str：需要转换拼音的中文
> 返回的是一个数组，第一个元素是全拼，第二个元素是简拼

```js
let str = "李明";
this.$LCLP.pinyin(str); // ['liming', 'lm']
```

## 指定属性值查询数据并返回该元素以及下标

> this.$LCLP.findItemByProp(data, prop, value)
> data：需要查询的数据数组
> prop：属性名
> value：属性值
> 返回一个对象：{item:满足条件的元素, index:该元素下标}

```js
const data = [
  { name: "apple", color: "red" },
  { name: "banana", color: "yellow" },
  { name: "orange", color: "orange" },
];
const prop = "name";
const value = "banana";
const result = this.$LCLP.findItemByProp(data, prop, value);
console.log(result); // 输出: { item: { name: 'banana', color: 'yellow' }, index: 1 }
```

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

const data = [
  { name: "张三", age: 25, gender: "男", city: "北京" },
  { name: "李四", age: 25, gender: "女", city: "北京" },
  { name: "王五", age: 20, gender: "男", city: "广州" },
  { name: "赵六", age: 35, gender: "女", city: "深圳" },
  { name: "Tom", age: 28, gender: "男", city: "上海" },
  { name: "Jerry", age: 22, gender: "男", city: "上海" },
];
```

## 替换指定字符

> this.$LCLP.replaceString(str, oldSubStr, newSubStr, isReplaceAll);
> str: 字符串数据
> oldSubStr: 要替换的字符串
> newSubStr：要替换为的新字符串
> isReplaceAll：是否全部替换（可选，默认为`false`替换第一个）true全部替换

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
> 注意：时间排序支持对不同时间格式的字符串进行排序 如：YYYY-MM-DD HH:mm:ss或YYYYMMDDHHmmss，也支持系统时间格式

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
let arr = [0, 1, 2, 3, 4, 5, 6, 7, 8];
let newArr = this.$LCLP.shuffleArray(arr, 5); // [5, 6, 7, 8, 0, 1, 2, 3, 4]
```

## 预览图片

> **this**.$LCLP.createScaleImage(url)
> url: 图片地址

```js
this.$LCLP.createScaleImage(
  "https://file.iviewui.com/images/image-demo-10.jpg",
);
```

## 深拷贝

> this.$LCLP.deepClone(obj)
>
> obj：复杂类型的数据

```js
let data = [
  { name: "Tom", age: 28, birthday: "1993-01-01" },
  { name: "Jerry", age: 22, birthday: "1999-05-10" },
  { name: "Alice", age: 32, birthday: "1989-11-22" },
  { name: "Bob", age: 30, birthday: "1991-07-05" },
];
let deepData = this.$LCLP.deepClone(data);
```
