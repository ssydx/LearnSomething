# fontmatter
`frontmatter` 是针对单个 `markdown` 的配置片段, 在一定程度上自定义每个页面的显示效果。\
注意: 它必须位于每个页面的最开始。

## 基本示例
支持 `yaml` 和 `json` 两种格式。
::: code-group
```markdown [yaml]
---
title: fontmatter
---
正文内容...
```
```markdown [json]
---
{
  "title": "fontmatter"
}
---
正文内容...
```
:::



## 页面信息
```markdown
# 覆盖站点信息的 title
title
# 覆盖站点信息的 titleTemplate
titleTemplate
# 覆盖站点信息的 description
description
# 覆盖站点信息的 head
head
```



## 页面布局
```markdown
# 默认 'doc'
layout: 'doc' | 'home' | 'page' | false | Component
```



## 主题配置
```markdown
# boolean, 默认 true
navbar

# boolean, 默认 true
sidebar 

# 覆盖站点级别的同配置
aside
# 覆盖站点级别的同配置
outline

# boolean, 默认 true, 注意其仅在 layout 为 home 时有效
footer
# boolean, 默认 true
editLink
```



## `lastUpdated`
```markdown
# boolean | Date, 默认 true, 直接指定时间时可覆盖 Git 时间戳
lastUpdated
```



## `prev` 和 `next`
```markdown
# 默认自动根据侧边栏生成
prev: string | false | { text?: string; link?: string }
next: string | false | { text?: string; link?: string }
```



## `hero` 和 `features`
仅在 `layout` 为 ` home` 时有效。
### `hero`
```markdown
# hero:
#   name?: string
#   text: string
#   tagline?: string
#   image?:
#     | string
#     | { src: string, alt?: string }
#     | { light: string, dark: string, alt?: string }
#   actions?:
#     - theme?: 'brand' | 'alt'
#       text: string
#       link: string
#       target?: string
#       rel?: string
```
### `features`
```markdown
# features:
#   - icon?:
#       | string
#       | { src: string, alt?: string, width?: string, height: string }
#       | { light: string, dark: string, alt?: string, width?: string, height: string }
#     title: string
#     details: string
#     link?: string
#     linkText?: string
#     rel?: string
#     target?: string
```



## 其他配置
```markdown
# 将指定类名添加到特定页面的根容器(即 Layout 容器上), 以便使用该类进行页面样式设置
pageClass
```