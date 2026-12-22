### 行增强
行增强会造成 ```````` 的代码块无法使 `````` 的代码块原样显示。\
不同语言需要使用不同的注释形式。\
`[!code highlight]` 高亮, `[!code warning]` 警告, `[!code error]` 错误。\
`[!code --]` 删除, `[!code ++]` 增加。\
`[!code focus:2]` 聚焦(行数可省略, 默认为 1)
#### python
```python
print('hello world!') # [!code highlight]
def add(x, y): # [!code warning]
    return x + y # [!code error]


a = 15 # [!code --]
a = 10 # [!code ++]
b = 20

c = add(a, b) # [!code focus:2]
print(f'c = {c}')
```
#### js
```js
console.log('hello world!'); // [!code highlight]
function add(x, y) { // [!code warning]
    return x + y; // [!code error]
}

const a = 15; // [!code --]
const a = 10; // [!code ++]
const b = 20;

const c = add(a, b); // [!code focus:2]
console.log(`c = ${c}`);
```

### 特殊的自定义容器
#### `raw`
用于隔离 Vitepress 的样式和路由。
#### `v-pre`
用于原样显示。
### 数学
需要安装特定模块并显式开启才可使用。