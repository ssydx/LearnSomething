# Vitepress

## 介绍
`Vitepress` 是一个静态站点生成器(`SSR`)。 通过编写扩展的 `markdown` 文件及少量配置即可来完成内容网站的搭建。

`Vitepress` 基于 `Vite` + `Vue3` 进行开发, 因此可以无缝集成现有的 `vue` 文件, 并且进行热重载。

`Vuepress` 基于 `Webpack` + `Vue2` , 已不再活跃开发, `Vitepress` 是其继任者。

它使用 `Vue Router` 的基于文件的路由来自动创建路由到文件的映射关系, 只要满足特定的文件组织结构。

它使用 `markdown-it` 解析器(使用 `Shiki` 进行代码高亮)处理 `markdown` 文件。

## 安装
建议在项目目录下创建 `docs` 目录作为 `Vitepress` 的根目录。

`../../../.vitepress` 是配置目录, `docs/public/` 是静态资源目录。

```shell
pnpm add -D vitepress
pnpx vitepress init
pnpm run docs:dev
```

## 部署
```shell
npm run docs:build
npm run docs:preview
```


## 扩展知识
`markdown-it` 具有繁荣的扩展插件生态。

`marked` 是另一个流行的 `markdown` 解析器, 以极速轻量闻名。

`Shiki` 的设计目标是达成和 `VS Code` 相同的 `textmate` 样式。

`highlight.js` 和 `prismjs` 同样是广泛使用的知名代码高亮器。

`textmate` 是 Mac OS 上的知名代码编辑器, 其代码高亮样式被广泛采用。