### 构建相关
```markdown
# 并不是 base 标签, 默认 '/'
base: string
# 静态资源目录, 因为实际部署时静态资源可能单独部署到 CDN
assetsBase?: string
# 默认 false, 构建阶段检查链接的有效性
ignoreDeadLinks: boolean | 'localhostLinks' | (string | RegExp | ((link: string, source: string) => boolean))[]
# 实验特性, 用于多页应用
mpa
```
### 构建钩子
```markdown
buildEnd
postRender
transformHead
transformHtml
transformPageData
```