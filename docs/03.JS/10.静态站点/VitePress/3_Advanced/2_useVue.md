# 使用 Vue
整个 `markdown` 文件本身其实也是 `vue` 单文件组件(`SFC`)。

除 `script` 标签 和 `style` 标签外的内容均视为 `template` 标签下的内容, 因此诸如 `vue` 指令或组件的用法都可正常使用。
但为解决原样显示的问题, 存在一些例外项。

## 正常
### 输入
```markdown
<p>{{ 10 + 20 }}</p>
<p v-for="i in 3" :key="i">{{ i }}</p>
```
### 输出
<p>{{ 10 + 20 }}</p>
<p v-for="i in 3" :key="i">{{ i }}</p>

## 利用 `v-pre` 指令进行原样显示
`v-pre` 是 `Vue` 用来原样显示的指令。
### 输入
```markdown
<p v-pre>{{ 10 + 20 }}</p>
<p v-pre v-for="i in 3" :key="i">{{ i }}</p>
```
### 输出
<p v-pre>{{ 10 + 20 }}</p>
<p v-pre v-for="i in 3" :key="i">{{ i }}</p>


## 利用 `v-pre` 容器进行原样显示
`v-pre` 是 `Vitepress` 用来原样显示的容器。\
本质是添加 `v-pre` 指令。
### 输入
```markdown
::: v-pre
<p>{{ 10 + 20 }}</p>
<p v-for="i in 3" :key="i">{{ i }}</p>
:::
```
### 输出
::: v-pre
<p>{{ 10 + 20 }}</p>
<p v-for="i in 3" :key="i">{{ i }}</p>
:::

## 代码块默认原样显示
本质是自动添加 `v-pre` 指令。
### 输入
````markdown
```markdown
<p>{{ 10 + 20 }}</p>
<p v-for="i in 3" :key="i">{{ i }}</p>
```
````
### 输出
```markdown
<p>{{ 10 + 20 }}</p>
<p v-for="i in 3" :key="i">{{ i }}</p>
```

## 代码块取消模板插值的原样显示
通过在语言类型添加 `-vue` 后缀可以使模板插值恢复。\
注意：指令等无法恢复(`v-pre` 也无法恢复)。
### 输入
````markdown
```markdown-vue
<p>{{ 10 + 20 }}</p>
<p v-pre>{{ 10 + 20 }}</p>
```
````
### 输出
```markdown-vue
<p>{{ 10 + 20 }}</p>
<p v-pre>{{ 10 + 20 }}</p>
```

## script
由于一个 `markdown` 文件本质就是一个单文件组件, 因此最多只能有一个 `script`。
### 输入
```markdown
<script setup lang="ts">
console.log('hello vitepress!');
</script>
```
### 输出
此处借助引入文件的扩展语法, 便于获得完整的代码补全功能。\
结果见控制台输出。


## style
不建议使用 `scoped` 模式, 这是 `vue` 为组件独享样式而设计的一种样式方案, 原理是给每个组件的所有元素赋予统一 `data-v-xxx` 的属性。
这会显著增加页面大小, 在 `vitepress` 下通常是不必要的, 建议使用 `module` 模式(`vue` 提供的另一种样式方案)。
### 输入
```markdown
<style module>
.cls {
  background-color: cyan;
}
</style>

<span :class="$style.cls">高亮文本</span>
```
### 输出
此处借助引入文件的扩展语法, 便于获得完整的代码补全功能。\
结果: <span :class="$style.cls">高亮文本</span>。



<!--@include: ./parts/2_useVue.vue-->