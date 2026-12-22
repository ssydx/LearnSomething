## 特殊写法
### 引用链接
注意: 引用链接只是分离使用和定义的位置(便于集中管理链接定义), 并不具备脚注的效果。\
同一标签对应的定义只能有一次, 重复定义则只有首次定义的生效。\
同一标签对应的使用可以有多次, 共享同一个定义。
#### 链接
::: code-group
```markdown
[text][label-l-1-1]
[label-l-1-1]: href
[text][label-l-1-2]
[label-l-1-2]: href 'title'
[text][label-l-1-3]
[label-l-1-3]: href "title"
[text][label-l-1-4]
[label-l-1-4]: href (title)

[label-l-2-1][]
[label-l-2-1]: href
[label-l-2-2][]
[label-l-2-2]: href 'title'
[label-l-2-3][]
[label-l-2-3]: href "title"
[label-l-2-4][]
[label-l-2-4]: href (title)

[label-l-3-1]
[label-l-3-1]: href
[label-l-3-2]
[label-l-3-2]: href 'title'
[label-l-3-3]
[label-l-3-3]: href "title"
[label-l-3-4]
[label-l-3-4]: href (title)
```
```html
<a href="href">text</a>
<a href="href" title="title">text</a>
<a href="href" title="title">text</a>
<a href="href" title="title">text</a>

<a href="href">label-l-2-1</a>
<a href="href" title="title">label-l-2-2</a>
<a href="href" title="title">label-l-2-3</a>
<a href="href" title="title">label-l-2-4</a>

<a href="href">label-l-3-1</a>
<a href="href" title="title">label-l-3-2</a>
<a href="href" title="title">label-l-3-3</a>
<a href="href" title="title">label-l-3-4</a>
```
:::
#### 图片
::: code-group
```markdown
![alt][label-i-1-1]
[label-i-1-1]: src
![alt][label-i-1-2]
[label-i-1-2]: src 'title'
![alt][label-i-1-3]
[label-i-1-3]: src "title"
![alt][label-i-1-4]
[label-i-1-4]: src (title)

![label-i-2-1][]
[label-i-2-1]: src
![label-i-2-2][]
[label-i-2-2]: src 'title'
![label-i-2-3][]
[label-i-2-3]: src "title"
![label-i-2-4][]
[label-i-2-4]: src (title)

![label-i-3-1]
[label-i-3-1]: src
![label-i-3-2]
[label-i-3-2]: src 'title'
![label-i-3-3]
[label-i-3-3]: src "title"
![label-i-3-4]
[label-i-3-4]: src (title)
```
```html
<img src="src" alt="alt" />
<img src="src" alt="alt" title="title" />
<img src="src" alt="alt" title="title" />
<img src="src" alt="alt" title="title" />

<img src="src" alt="label-i-2-1" />
<img src="src" alt="label-i-2-2" title="title" />
<img src="src" alt="label-i-2-3" title="title" />
<img src="src" alt="label-i-2-4" title="title" />

<img src="src" alt="label-i-3-1" />
<img src="src" alt="label-i-3-2" title="title" />
<img src="src" alt="label-i-3-3" title="title" />
<img src="src" alt="label-i-3-4" title="title" />
```
:::
### 自动链接
`href` 只能使用绝对路径。
::: code-group
```markdown
<https://example.com>
<ssydx@qq.com>
```
```html
<a href="https://example.com">https://example.com</a>
<a href="mailto:ssydx@qq.com">ssydx@qq.com</a>
```
:::

### 一级/二级标题
`Setext` 式写法。
::: code-group
```markdown
heading 1
=========
heading 2
---------
```
```html
<h1>heading 1</h1>
<h2>heading 2</h2>
```
:::

### 缩进代码块
在普通段落后空一行, 每行缩进四个空格或一个制表符的内容被视为缩进代码块。\
无法像围栏代码块那样享受代码高亮等特性。
::: code-group
```markdown
paragraph

    print('hello world!')
```
```html
<p>paragraph</p>
<pre><code>print('hello world!')
</code></pre>
```
:::