# CommonMark 标准
主要内容来自 [CommonMark](https://spec.commonmark.org/)。

此处的 `markdown` / `html` 对比仅供示例, 实际行为取决于渲染器。 \
`markdown` 原生支持 `html`, 但除非必要否则不建议混用, 会造成语义混乱、维护困难以及嵌入攻击等。\
`markdown` 使用 `\` 作为转义字符, 同时支持 html 实体, 如: `&amp;`, `&lt;`, `&gt;` 等。

## 行内
近似对应 `html` 的行内元素。
### 行
单纯的换行被视为软换行, 行以空格分隔。

真实的换行被视为硬换行, 需要行尾添加反斜杠或双空格(建议使用反斜杠, 因为部分编辑器会自动去除行尾空格)。
::: code-group
```markdown
line1\
line2
```
```html
<p>line1<br />
line2</p>
```
:::
### 倾斜
`* *` 和 `_ _` 都是合法的倾斜标记。
::: code-group
```markdown
*word*
_word_
```
```html
<em>word</em>
<em>word</em>
```
:::
### 加粗
`** **` 和 `__ __` 都是合法的加粗标记。
::: code-group
```markdown
**word**
__word__
```
```html
<strong>word</strong>
<strong>word</strong>
```
:::
### 代码
用于原样显示。
::: code-group
```markdown
`code`
```
```html
<code>code</code>
```
:::
### 链接
`href` 可以包含协议, 例如: `mailto:` 表示邮件。\
`href` 可以使用相对路径。\
`href` 可以使用 `query` 和 `hash` 。
::: code-group
```markdown
[text](href)
[text](href 'title')
[text](href "title")
[text](href (title))
```
```html
<a href="href">text</a>
<a href="href" title="title">text</a>
<a href="href" title="title">text</a>
<a href="href" title="title">text</a>
```
:::
### 图片
`src` 可以使用相对路径。
::: code-group
```markdown
![alt](src)
![alt](src 'title')
![alt](src "title")
![alt](src (title))
```
```html
<img src="src" alt="alt" />
<img src="src" alt="alt" title="title" />
<img src="src" alt="alt" title="title" />
<img src="src" alt="alt" title="title" />
```
:::



## 块级
近似对应 `html` 的块级元素。
### 段落
段落之间需要使用空行进行分隔, 否则仍属同一段落。
::: code-group
```markdown
paragraph1

paragraph2
```
```html
<p>paragraph1</p>
<p>paragraph2</p>
```
:::
### 标题
`ATX` 式写法。\
`# `, `## `, `### `, `#### `, `##### ` 和 `###### ` 都是合法的标题标记。
::: code-group
```markdown
# heading 1
## heading 2
### heading 3
#### heading 4
##### heading 5
###### heading 6
```
```html
<h1>heading 1</h1>
<h2>heading 2</h2>
<h3>heading 3</h3>
<h4>heading 4</h4>
<h5>heading 5</h5>
<h6>heading 6</h6>
```
:::
### 分隔符
`---`, `___` 和 `***` 都是合法的分隔符标记。
::: code-group
```markdown
---
___
***
```
```html
<hr />
<hr />
<hr />
```
:::
### 引用块
::: code-group
```markdown
> quote something
```
```html
<blockquote><p>quote something</p></blockquote>
```
:::
### 代码块
用于原样显示。\
又称围栏代码块。\
代码高亮的支持度因渲染器的高亮模块而异, `markdown-it` 使用 `Shiki` 进行高亮, 支持多达上百种编程语言。
::: code-group
````markdown
```python
print('hello world!')
```
````
```html
<pre><code class="language-python">print('hello world!')
</code></pre>
```
:::
### 无序列表
`- `, `+ ` 和 `* ` 都是合法的无序列表标记, 但同一列表内不可混用(改变标记意味着开始新列表)。\
无序列表支持嵌套。
::: code-group
```markdown
- item1
- item2
- item3
+ item1
+ item2
+ item3
* item1
* item2
* item3
```
```html
<ul>
    <li>item1</li>
    <li>item2</li>
    <li>item3</li>
</ul>
<ul>
    <li>item1</li>
    <li>item2</li>
    <li>item3</li>
</ul>
<ul>
    <li>item1</li>
    <li>item2</li>
    <li>item3</li>
</ul>
```
:::
### 有序列表
`. ` 和 `) ` 都是合法的有序列表标记, 但同一列表内不可混用(改变标记意味着开始新列表)。\
有序列表支持嵌套。
列表的首项编号决定该列表的起始编号, 后续递增。\
注意: 首项编号为 1 才能自动中断段落, 否则必须在前面添加空行。
::: code-group
```markdown
1. item1
2. item2
3. item3
1) item1
2) item2
3) item3
3. item1
4. item2
5. item3
03) item1
04) item2
05) item3
```
```html
<ol start="1">
    <li>item1</li>
    <li>item2</li>
    <li>item3</li>
</ol>
<ol start="1">
    <li>item1</li>
    <li>item2</li>
    <li>item3</li>
</ol>
<ol start="3">
    <li>item1</li>
    <li>item2</li>
    <li>item3</li>
</ol>
<ol start="3">
    <li>item1</li>
    <li>item2</li>
    <li>item3</li>
</ol>
```
:::



<!--@include: ./parts/1_CM.md -->