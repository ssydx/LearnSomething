# GitHub Flavored Markdown 扩展
简称 GFM, 是最流行的 MD 扩展, 支持度较好(此处仅列出广泛支持的部分语法)。

此处的 markdown/html 对比仅供示例, 实际行为取决于渲染器。



## 行内
### 删除
::: code-group
```markdown
~~word~~
```
```html
<s>word</s>
```
:::
### 增强的自动链接
通过在 `:` 或 `/` 前添加 `\` 可以避免自动链接。
::: code-group
```markdown
https://example.com
```
```html
<a href="https://example.com">https://example.com</a>
```
:::
### 脚注
同一标签对应的定义只能有一次, 重复定义则只有首次定义的生效。\
同一标签对应的使用可以有多次, 共享同一个定义。\
脚注的定义会自动放到 `main` 标签之后的 `section` 标签内, 作为 `ol` 的子元素。
::: code-group
```markdown
word word word[^label]
[^label]: This is foot notation!
```
```html
word word word<sup><a href="#footnote1">[1]</a><a id="footnote-ref1"></a></sup>
<section>
    <ol>
        <li id="footnote1" tabindex="-1">
            <p>This is foot notation! <a href="#footnote-ref1">↩︎</a></p>
        </li>
    </ol>
</section>
```
:::
### emoji
表情的本质是渲染阶段替换为特定的 unicode, 因此不同平台的渲染效果有差异。\
emoji 相关的 unicode 是一个有趣的话题, 可自行查询相关资料。\
不同渲染器对表情的支持度不同, 此处列出一些常用的表情。
<!--@include: ./parts/2_GFM.md -->


## 块级
### 任务列表
不具备交互能力。
::: code-group
```markdown
- [ ] 未完成
- [x] 已完成
- [ ] 未完成
```
```html
<ul>
    <li>
        <input type="checkbox" id="task-item-0" disabled="disabled">
        <label for="task-item-0"> 未完成</label>
    </li>
    <li class="task-list-item">
        <input type="checkbox" id="task-item-1" checked="checked" disabled="disabled">
        <label for="task-item-1"> 已完成</label>
    </li>
    <li class="task-list-item">
        <input type="checkbox" id="task-item-2" disabled="disabled">
        <label for="task-item-2"> 未完成</label>
    </li>
</ul>
```
:::
### 表格
`:` 用于指示对齐方式, 默认左对齐。
::: code-group
```markdown
| name | age | sex | score |
| ---- | :-- | --: | :---: |
| 张三 | 26  | 男  |  89   |
| name | 35  | 女  |  91   |
```
```html
<table>
  <thead>
    <tr><th>name</th><th align="left">age</th><th align="right">sex</th><th align="center">score</th></tr>
  </thead>
  <tbody>
    <tr><td>张三</td><td align="left">26</td><td align="right">男</td><td align="center">89</td></tr>
    <tr><td>name</td><td align="left">35</td><td align="right">女</td><td align="center">91</td></tr>
  </tbody>
</table>
```
:::