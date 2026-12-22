


## 安装

```shell
pnpm i -D vitepress-sidebar
```



```shell
documentRootPath: 项目根目录

scanStartPath: 子文件夹(代表一个侧边栏)
resolvePath: 访问哪个路径时展示该侧边栏
basePath：路径重写适配

splitSidebarByFolder：按文件夹拆分侧边栏
followSymlinks：跟随符号链接

collapsed	boolean|null|undefined	undefined	✅
collapseDepth	number	1	✅
collapseFromLevel	number	undefined	✅

# 每个侧边栏顶层生成一个总分组
rootGroupText	string	'Table of Contents'	⚠️
rootGroupLink	string	null	⚠️
rootGroupCollapsed	boolean|null|undefined	null	⚠️


# 包含.xxx 文件?
includeDotFiles	boolean	false	✅
# 包含空文件夹
includeEmptyFolder	boolean	false	✅
# 包含当前侧边栏顶级目录下的index.md
includeRootIndexFile	boolean	false	⚠️
# 包含当前侧边栏子目录下的index.md
includeFolderIndexFile	boolean	false	✅

# 让文件夹自身可点击
# 指向同名文件(二选一)
useFolderLinkFromSameNameSubFile	boolean	false	✅
# 指向 index.md(二选一)
useFolderLinkFromIndexFile	boolean	false	✅
# 链接不含具体文件？
folderLinkNotIncludesFileName	boolean	false	✅

# 排除指定文件夹
excludeByGlobPattern	string[]	[]	✅
excludeFilesByFrontmatterFieldName	string|null	null	✅
excludeByFolderDepth	number|null	null	✅



# 指定前缀
prefixSeparator            string|RegExp  '.'
# 在链接中移除前缀
removePrefixFromLink       boolean        false
# 排序后在菜单文本中移除前缀
removePrefixAfterOrdering  boolean        false

# 连字符转空格符(发生在移除前缀前)
hyphenToSpace	boolean	false	✅
# 下划线转空格(发生在移除前缀前)
underscoreToSpace	boolean	false	✅
capitalizeFirst	boolean	false	✅
capitalizeEachWords	boolean	false	✅
keepMarkdownSyntaxFromTitle	boolean	false	✅


# 手动排序, 不在里面的排在后面
manualSortFileNameByPriority	string[]	[]	✅
# 文件夹强制排在开头或结尾
sortFolderTo	undefined|'top'|'bottom'	undefined	✅
sortMenusByName	boolean	false	✅
sortMenusByFileDatePrefix	boolean	false	✅
sortMenusByFrontmatterOrder	boolean	false	✅
frontmatterOrderDefaultValue	number	0	✅
sortMenusByFileCreateDate	boolean	false	✅
sortMenusByFileModifyDate	boolean	false	✅
sortMenusByFrontmatterDate	boolean	false	✅
sortMenusOrderByDescending	boolean	false	✅
sortMenusOrderNumericallyFromTitle	boolean	false	✅
sortMenusOrderNumericallyFromLink	boolean	false	✅
sortMenusByCustomFunction	(a: SidebarSortItem, b: SidebarSortItem) => number	undefined	❌
```

## 示例

```shell
import {DefaultTheme, defineConfig, UserConfig} from 'vitepress'
import {withSidebar} from "vitepress-sidebar";
import {VitePressSidebarOptions} from "vitepress-sidebar/types";
const comm_sidebar_config: VitePressSidebarOptions = {
  documentRootPath: '/docs',
  includeEmptyFolder: true,
  prefixSeparator: '.',
  removePrefixAfterOrdering: true,
  hyphenToSpace: true,
  collapsed: false,
}
const user_config: UserConfig<DefaultTheme.Config> = {
  title: "Learn Something",
  description: "This is for personal learning",
  themeConfig: {
    nav: [
      {
        text: "HTML",
        link: '/B1.HTML/0.index',
      },
      {
        text: "CSS",
        link: '/B2.CSS/0.index',
      },
      {
        text: "JavaScript",
        link: '/B3.JS/0.index',
      },
    ],
    outline: {
      level: [2, 4],
      label: '本页目录',
    }
  }
};

const sidebar_config: VitePressSidebarOptions[] = [
  {
    scanStartPath: 'B1.HTML',
    resolvePath: '/B1.HTML/',
    ...comm_sidebar_config,
  },
  {
    scanStartPath: 'B2.CSS',
    resolvePath: '/B2.CSS/',
    ...comm_sidebar_config,
  },
  {
    scanStartPath: 'B3.JS',
    resolvePath: '/B3.JS/',
    ...comm_sidebar_config,
  },
]

export default defineConfig(withSidebar(user_config, sidebar_config))

```

## 示例

```shell
import {DefaultTheme, defineConfig, UserConfig} from 'vitepress'
import {withSidebar} from "vitepress-sidebar";
import {VitePressSidebarOptions} from "vitepress-sidebar/types";

const comm_sidebar_config: VitePressSidebarOptions = {
  documentRootPath: '/docs',
  includeEmptyFolder: true,
  prefixSeparator: '.',
  removePrefixAfterOrdering: true,
  hyphenToSpace: true,
  collapsed: false,
  debugPrint: true,
  useTitleFromFileHeading: true,
}
const PATHS = {
  HTML: '/1.HTML/',
  CSS: '/2.CSS/',
  JS: '/3.JS/',
  WebAPIs: '/4.WebAPIs/',
  Vue: '/5.Vue/'
}
function generateNav(Paths: Record<string, string>): DefaultTheme.NavItem[] {
  return Object.entries(Paths).map(([key, value]) => ({
    text: key,
    link: value + '0.index'
  }))
}
function generateSidebar(Paths: Record<string, string>): VitePressSidebarOptions[] {
  return Object.entries(Paths).map(([_, path]) => ({
    scanStartPath: path.slice(1, -1),
    resolvePath: path,
    ...comm_sidebar_config,
  }))
}

const user_config: UserConfig<DefaultTheme.Config> = {
  title: "Learn Web",
  description: "This is for personal learning!",
  themeConfig: {
    nav: generateNav(PATHS),
    outline: {
      level: [2, 4],
      label: '本页目录',
    }
  }
};

export default defineConfig(withSidebar(user_config, generateSidebar(PATHS)));
```

