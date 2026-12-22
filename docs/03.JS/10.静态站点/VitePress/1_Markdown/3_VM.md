# Vitepress Markdown 扩展
虽然部分特性, 如: `toc` 也被部分渲染器支持, 但更多则是不被其他渲染器支持的特性。

## 标题锚点
设置 id, 常用于修改标题锚点。
```markdown
# heading 1{#idname}
```



## 文件引入
可以使用 @ 基于 Vitepress 的根目录, 也可以使用相对路径。
> <\!--@include: ./parts/part1.md-->\
> <\!--@include: ./parts/part1.md{3,}-->\
> <\!--@include: ./parts/part1.md{,10}-->\
> <\!--@include: ./parts/part1.md{1,10}-->



## 增强的代码块
### 行高亮
设置高亮的行。
#### 输入
````markdown
```python{1,3-5,7}
def add(x, y):
    return x + y

a = 10
b = 20

c = add(a, b)
print(f'c = {c}')
```
````
#### 输出
```python{1,3-5,7}
def add(x, y):
    return x + y

a = 10
b = 20

c = add(a, b)
print(f'c = {c}')
```
### 行编号
起始行号可省略, 默认为 1。
#### 输入
````markdown
```python:line-numbers=1
print('hello world!')
```
````
#### 输出
```python:line-numbers=1
print('hello world!')
```
### 代码组
代码组名称可省略, 默认为语言类型。
#### 输入
````markdown
::: code-group
```python [demo.py]
print('hello world!')
def add(x, y):
    return x + y


a = 15
a = 10
b = 20

c = add(a, b)
print(f'c = {c}')
```
```js [demo.js]
console.log('hello world!');
function add(x, y) {
    return x + y;
}

const a = 15;
const a = 10;
const b = 20;

const c = add(a, b);
console.log(`c = ${c}`);
```
:::
````
#### 输出
::: code-group
```python [demo.py]
print('hello world!')
def add(x, y):
    return x + y


a = 15
a = 10
b = 20

c = add(a, b)
print(f'c = {c}')
```
```js [demo.js]
console.log('hello world!');
function add(x, y) {
    return x + y;
}

const a = 15;
const a = 10;
const b = 20;

const c = add(a, b);
console.log(`c = ${c}`);
```
:::



## 代码导入
可以使用 @ 基于 Vitepress 的根目录, 也可以使用相对路径。
```markdown
<<< @/filepath
<<< @/filepath{1,3-5,7}
```



## 自动目录
自动收集标题生成目录。
```markdown
[[toc]]
```



## 自定义容器
类似 Vitepress 风格的警告。\
默认标题为容器类型的全大写字母, 也可以自行设置。
### 输入
```markdown
::: info
This is an info box.
:::

::: tip
This is a tip.
:::

::: warning title
This is a warning.
:::

::: danger title
This is a dangerous warning.
:::

::: details title
This is a details block.
:::
```
### 输出
::: info
This is an info box.
:::

::: tip
This is a tip.
:::

::: warning title
This is a warning.
:::

::: danger title
This is a dangerous warning.
:::

::: details title
This is a details block.
:::



## Github 风格的警告
这并不属于 GFM 扩展, 但仍受到广泛支持。
### 输入
```markdown
> [!NOTE]
> 强调用户在快速浏览文档时也不应忽略的重要信息。

> [!TIP]
> 有助于用户更顺利达成目标的建议性信息。

> [!IMPORTANT]
> 对用户达成目标至关重要的信息。

> [!WARNING]
> 因为可能存在风险，所以需要用户立即关注的关键内容。

> [!CAUTION]
> 行为可能带来的负面影响。
```
### 输出
> [!NOTE]
> 强调用户在快速浏览文档时也不应忽略的重要信息。

> [!TIP]
> 有助于用户更顺利达成目标的建议性信息。

> [!IMPORTANT]
> 对用户达成目标至关重要的信息。

> [!WARNING]
> 因为可能存在风险，所以需要用户立即关注的关键内容。

> [!CAUTION]
> 行为可能带来的负面影响。



## 其他扩展
<!--@include: ./parts/3_VM.md-->