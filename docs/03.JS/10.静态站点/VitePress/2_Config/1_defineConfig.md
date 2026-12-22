# defineConfig

## 站点信息
```markdown
# <title>Vitepress</title>
# 站点标题, 默认 'Vitepress'
title: string

# 默认 每个页面的第一个 h1 标题 + title
# ':title | xxx' 此处的 :title 为每个页面的第一个 h1 标题
# 否则作为后缀
# 如果页面缺少 h1 标题将使用 title
titleTemplate: string | boolean

# <meta name="description" content="xxx">
# 默认 'A VitePress site'
description: string

# head 内的其他内容
head: [string, Record<string, string>] | [string, Record<string, string>, string]
[
['link', { rel: 'icon', href: '/favicon.ico' }],
]

# <html lang="en-US">
# 默认 'en-US'
lang: string
```



## `appearance`
```markdown
# true, 使用浏览器深浅色模式
# dark 则默认使用深色模式, 但仍可切换
# force-dark 则强制使用深色模式且不可切换
# 默认 true
appearance: boolean | 'dark' | 'force-dark' | import('@vueuse/core').UseDarkOptions
```

## `lastUpdated`
```markdown
# 是否在每个 layout: doc 的页面显示最后编辑时间(读取 Git 的版本时间戳), 默认 false
lastUpdated: boolean
```



## 主题配置
以下配置均属于 `themeConfig` 的子配置
### 导航区配置
#### `nav`
```markdown
# 导航栏链接

# NavItem[]
# NavItem: NavItemComponent | NavItemWithLink | NavItemWithChildren
# NavItemComponent: { component: string, props?: Record<string, any> }
# NavItemWithLink: {
#   text: string, 
#   link: string | ((payload: PageData) => string)
#   items?: never
#   activeMatch?: string
#   rel?: string
#   target?: string
#   noIcon?: boolean
# }
# NavItemWithChildren: {
#   text?: string
#   items: (NavItemComponent | NavItemChildren | NavItemWithLink)[]
#   activeMatch?: string
# }
# NavItemChildren {
#   text?: string
#   items: NavItemWithLink[]
# }

# 无默认值
```
#### `logo` 和 `siteTitle`
```markdown
# logo
# 站点图标, 建议将资源放到 public 目录

# { light: string, dark: string, alt?: string }
# { src: string, alt?: string }
# string

# 无默认值



# siteTitle
# 站点标题

# string 设置站点标题, false 关闭站点标题

# 默认 使用站点信息中的 title
```
#### `search`
```markdown
# 搜索框

# { provider: 'local', options?: LocalSearchOptions }
# { provider: 'algolia', options: AlgoliaSearchOptions }

# 无默认值
```
#### `i18nRouting`
```markdown
# 国际化, 必须准备多套文档
```
#### `langMenuLabel`
```markdown
# 自定义导航栏中语言切换按钮的 aria-label, 仅在开启 i18nRouting 时生效

# 默认 Change language
```
#### `socialLinks`
```markdown
# 社交账户链接
```
#### `lightModeSwitchTitle` 和 `darkModeSwitchTitle`
```markdown
# 切换浅色模式的提示文本, 默认 'Switch to light theme'
lightModeSwitchTitle

# 切换深色模式的提示文本, 默认 'Switch to dark theme'
darkModeSwitchTitle
```

### 侧边区配置
#### `sidebar`
```markdown
# 侧边栏链接

# SidebarItem[] | SidebarMulti
# SidebarItem: {
#   text?: string
#   link?: string
#   items?: SidebarItem[]
#   collapsed?: boolean
#   base?: string
#   docFooterText?: string
#   rel?: string
#   target?: string
# }
# SidebarMulti: {
#   [path: string]: SidebarItem[] | { items: SidebarItem[]; base: string }
# }

# 无默认值
```

### 大纲区配置
#### `aside`
```markdown
# true 开启(在右侧), false 关闭, 'left' 开启(在左侧)

# 默认 true
```
#### `outline`
```markdown
# 大纲栏目录

# { label?: string, level?: number | [number, number] | 'deep' }
# number | [number, number] | 'deep'
# false

# label 大纲栏标题, level 大纲栏层级
# number 显示特定层级, [number, number] 显示层级范围, 'deep' 相当于 [2, 6]

# 默认 { label: 'On this page', level: 2 }
```
#### `carbonAds`
```markdown
# 广告信息, 需对接 carbonAds 网站

# { code: string, placement: string, format?: 'classic' | 'responsive' | 'cover' }

# 无默认值
```

### 页脚区配置
#### `docFooter`
```markdown
# 上一页/下一页

# prev?: string | false, next?: string | false

# 默认 'Previous page' 和 'next page'
```
#### `footer`
```markdown
# 页脚信息, 仅在 layout 为 home 时有效

# { message?: string, copyright?: string }

# 无默认值
```
#### `lastUpdated`
```markdown
# 最后更新时间的样式设置, 前提是开启最后更新时间

# { text?: string, formatOptions?: Intl.DateTimeFormatOptions & { forceLocale?: boolean } }

# 默认 { text: 'Last updated', formatOptions: { dateStyle: 'short',  timeStyle: 'short' } }
```
#### `editLink`
```markdown
# 编辑链接, 通常是 GitHub/GitLab 等代码托管平台, 结合 CI/CD 可以实现文档后台的效果

# { pattern: string | ((payload: PageData) => string), text?: string }

# 无默认值
```

### `externalLinkIcon`
```markdown
# 是否在外部链接后显示外链图标, 默认 false
externalLinkIcon: boolean
```

### 移动端专用配置
```markdown
# 自定义深浅色模式切换的标签, 默认 'Appearance'
darkModeSwitchLabel: string

# 自定义侧边栏菜单的标签, 默认 'Menu'
sidebarMenuLabel: string

# 自定义返回顶部按钮的标签, 默认 'Return to top'
returnToTopLabel: string
```



## 路由配置
```markdown
# 默认 false, true 会清除尾部的 .html, 可能影响服务器部署
cleanUrls: boolean
# 强制重写路由映射, 通常用于微调路由
rewrites: Record<string, string>
```



## 构建配置
### `srcDir` 和 `srcExclude`
`srcDir` 是源目录, 即存放 `markdown` 文件的目录, 相对根目录。默认值为 `.`, 即根目录。\
`srcExclude` 是要排除的 `markdown` 的文件或目录, 相对源目录。 默认值为 `undefined`。\
注意: `vitepress` 的根目录未必是项目目录(通常会在项目目录下创建 `docs` 目录作为 `vitepress` 的根目录), 它指的是 `.vitepress/` 的父目录。
```markdown
srcDir: string
srcExclude: string[]
```
### `outDir` 和 `assetsDir`
`outDir` 是输出目录, 即构建产物的目录, 相对根目录。 默认值为 `./.vitepress/dist`。\
`assetsDir` 是静态资源目录, 相对输出目录。默认值为 `assets`。\
注意: `assetsDir` 和 `public` 是不同阶段的不同目录。\
`public` 是源目录的特殊目录, 其中的静态资源会被直接原样复制到输出目录下。适用于不需构建处理的资源, 使用时直接使用绝对路径(无需 `/public` 路径前缀)。\
`assetsDir` 用于保存来自除 `public` 目录下的其他所有经构建处理的静态资源(资源可能被进行压缩哈希重命名等操作)。
```markdown
outDir: string
assetsDir: string
```
### `cacheDir`
`cacheDir` 是缓存目录, 用于开发阶段的 `Vite` 提速, 相对根目录。默认值为 `./.vitepress/cache`。
```markdown
cacheDir: string
```



## 高级配置
```markdown
# 可以配置 markdown-it 的相关选项, 例如是否开启某项扩展功能
markdown
# 透传 vite 的原始配置
vite
# 透传 @vitejs/plugin-vue 的原始配置
vue
```



## 其他配置
<!--@include: ./parts/1_defineConfig.md-->