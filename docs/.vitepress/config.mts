import {DefaultTheme, defineConfig, UserConfig} from 'vitepress'
import {VitePressSidebarOptions} from "vitepress-sidebar/types";
import {withSidebar} from "vitepress-sidebar";

const comm_sidebar_config: VitePressSidebarOptions = {
  documentRootPath: '/docs',
  // debugPrint: true,
  
  includeEmptyFolder: false,
  includeDotFiles: false,
  includeRootIndexFile: true,
  includeFolderIndexFile: false,
  
  prefixSeparator: '.',
  removePrefixAfterOrdering: true,
  removePrefixFromLink: true,
  
  hyphenToSpace: true,
  manualSortFileNameByPriority: [
      'index.md',
  ],
  useTitleFromFileHeading: true,
}

const user_config: UserConfig<DefaultTheme.Config> = {
  base: '/LearnSomething/',
  title: "Learn Something",
  description: "Learn Something for personal!",
  themeConfig: {
    returnToTopLabel: '回到顶部',
    nav: [
      {
        text: "HTML",
        link: '/HTML',
      },
      {
        text: "CSS",
        link: '/CSS',
      },
      {
        text: "JavaScript",
        link: '/JS',
      },
      {
        text: "WebAPIs",
        link: '/WebAPIs',
      },
    ],
    outline: {
      level: [2, 4],
      label: '本页目录',
    },
    
  }
};

const sidebar_config: VitePressSidebarOptions[] = [
  {
    scanStartPath: '01.HTML',
    resolvePath: '/HTML/',
    ...comm_sidebar_config,
  },
  {
    scanStartPath: '02.CSS',
    resolvePath: '/CSS/',
    ...comm_sidebar_config,
  },
  {
    scanStartPath: '03.JS',
    resolvePath: '/JS/',
    ...comm_sidebar_config,
  },
  {
    scanStartPath: '04.WebAPIs',
    resolvePath: '/WebAPIs/',
    ...comm_sidebar_config,
  },
]

export default defineConfig(withSidebar(user_config, sidebar_config))