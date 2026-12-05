export const LOCALES = ['en', 'zh-TW'] as const

export type AppLocale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: AppLocale = 'en'

type Messages = {
  htmlLang: string
  openGraphLocale: string
  siteDescription: string
  languageSwitch: string
  languageNames: Record<AppLocale, string>
  themeToggle: string
  themeLight: string
  themeDark: string
  themeSystem: string
  nav: {
    home: string
    blog: string
    projects: string
    about: string
    more: string
  }
  home: {
    greeting: string
    description: string
    signoff: string
    recentPosts: string
    allPosts: string
    morePosts: string
    subscribeViaRss: string
    introBeforeBlog: string
    introBlog: string
    introBetweenBlogAndProjects: string
    introProjects: string
    introBetweenProjectsAndAbout: string
    introAbout: string
    introAfterAbout: string
  }
  pages: {
    aboutTitle: string
    blogTitle: string
    projectsTitle: string
  }
  aboutMarkdown: string
  projectsAnnouncement: string
  postRow: {
    unreadLabel: string
    postedOn: (postNumber: number, date: string) => string
  }
  post: {
    coverImageAlt: string
    noteLinkLabel: string
    publishedWithHackmdPrefix: string
    publishedLinkLabel: string
    giscusLang: string
  }
  siteSearch: {
    open: string
    placeholder: string
    loading: string
    pageLabel: string
    postLabel: string
    empty: (query: string) => string
  }
  shortcuts: {
    openHelp: string
    title: string
    description: string
    shortcutLabel: string
    actionLabel: string
    navigationSection: string
    postsSection: string
    historySection: string
    scrollSection: string
    goHome: string
    goPosts: string
    goProjects: string
    goAbout: string
    focusNextPost: string
    focusPreviousPost: string
    openFocusedPost: string
    focusSearch: string
    goBack: string
    scrollToTop: string
    scrollToBottom: string
    halfPageDown: string
    halfPageUp: string
    closeHelp: string
    scopeNote: string
  }
}

const messages: Record<AppLocale, Messages> = {
  en: {
    htmlLang: 'en',
    openGraphLocale: 'en_US',
    siteDescription: "Yukai's blog. Web tech, apps, photos, and notes.",
    languageSwitch: 'Language',
    languageNames: {
      en: 'EN',
      'zh-TW': '中',
    },
    themeToggle: 'Toggle color theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
    nav: {
      home: 'Home',
      blog: 'Blog',
      projects: 'Projects',
      about: 'About',
      more: 'More',
    },
    home: {
      greeting: 'Hi',
      description: "This is Yukai Huang's personal website.",
      signoff: 'Enjoy!',
      recentPosts: 'Recent posts',
      allPosts: 'All posts',
      morePosts: 'More posts',
      subscribeViaRss: 'Subscribe via RSS',
      introBeforeBlog: 'Here you can read my ',
      introBlog: 'recent posts',
      introBetweenBlogAndProjects: ', play with ',
      introProjects: 'side projects',
      introBetweenProjectsAndAbout: ', or ',
      introAbout: 'get to know me more',
      introAfterAbout: '.',
    },
    pages: {
      aboutTitle: 'About me',
      blogTitle: 'Blog',
      projectsTitle: 'Projects',
    },
    aboutMarkdown: `# About me

Hello there, this is Yukai Huang.

I'm an editor maniac, an indie software developer, and a jazz enthusiast.

Co-founded <a href="https://hackmd.io" target="_blank" rel="noreferrer noopener">HackMD</a>, working as a full time developer based in Taiwan.

Love making [side projects](/projects) and exploring [new ideas](https://github.com/users/Yukaii/projects/1).

You can find me on <a href="https://github.com/Yukaii" target="_blank" rel="noreferrer noopener">GitHub</a> and <a href="https://twitter.com/yukaii_h" target="_blank" rel="noreferrer noopener">Twitter</a>.`,
    projectsAnnouncement: `# Projects

Here are some of the projects that I've worked on.

For older projects, please visit my [GitHub](https://github.com/Yukaii), or browse [the older projects archive](./oldProjects).`,
    postRow: {
      unreadLabel: "You haven't read this article yet.",
      postedOn: (postNumber, date) => `#${postNumber} posted on ${date}`,
    },
    post: {
      coverImageAlt: 'cover image',
      noteLinkLabel: 'This post',
      publishedWithHackmdPrefix: 'is proudly published with',
      publishedLinkLabel: 'published',
      giscusLang: 'en',
    },
    siteSearch: {
      open: 'Search',
      placeholder: 'Search posts and pages',
      loading: 'Loading search index…',
      pageLabel: 'Page',
      postLabel: 'Post',
      empty: (query) => `No results matched "${query}".`,
    },
    shortcuts: {
      openHelp: 'Keyboard shortcuts',
      title: 'Keyboard shortcuts',
      description: 'A quick guide to site navigation.',
      shortcutLabel: 'Shortcut',
      actionLabel: 'Action',
      navigationSection: 'Navigation',
      postsSection: 'Post lists',
      historySection: 'History',
      scrollSection: 'Scrolling',
      goHome: 'Go home',
      goPosts: 'Go to posts',
      goProjects: 'Go to projects',
      goAbout: 'Go to about',
      focusNextPost: 'Focus next post',
      focusPreviousPost: 'Focus previous post',
      openFocusedPost: 'Open focused post',
      focusSearch: 'Focus search',
      goBack: 'Go back',
      scrollToTop: 'Focus first post',
      scrollToBottom: 'Focus last post',
      halfPageDown: 'Half page down',
      halfPageUp: 'Half page up',
      closeHelp: 'Close help',
      scopeNote:
        'Post list shortcuts work on the home page and blog index. Search focuses the visible page search when available, otherwise it opens site search.',
    },
  },
  'zh-TW': {
    htmlLang: 'zh-TW',
    openGraphLocale: 'zh_TW',
    siteDescription: 'Yukai 的部落格。網頁技術、應用程式、照片與筆記。',
    languageSwitch: '語言',
    languageNames: {
      en: 'EN',
      'zh-TW': '中',
    },
    themeToggle: '切換佈景主題',
    themeLight: '淺色',
    themeDark: '深色',
    themeSystem: '跟隨系統',
    nav: {
      home: '首頁',
      blog: '文章',
      projects: '專案',
      about: '關於',
      more: '更多',
    },
    home: {
      greeting: '哈囉',
      description: '這裡是 Yukai Huang 的個人網站。',
      signoff: '安久吧！',
      recentPosts: '最新文章',
      allPosts: '全部文章',
      morePosts: '更多文章',
      subscribeViaRss: '透過 RSS 訂閱',
      introBeforeBlog: '你可以在這裡看看我的 ',
      introBlog: '最新文章',
      introBetweenBlogAndProjects: '、玩玩我做過的 ',
      introProjects: 'side projects',
      introBetweenProjectsAndAbout: '，或是 ',
      introAbout: '更認識我一些',
      introAfterAbout: '。',
    },
    pages: {
      aboutTitle: '關於我',
      blogTitle: '文章',
      projectsTitle: '專案',
    },
    aboutMarkdown: `# 關於我

你好，我是 Yukai Huang。

我是個編輯器狂熱者、獨立軟體開發者，也是爵士樂愛好者。

我是 <a href="https://hackmd.io" target="_blank" rel="noreferrer noopener">HackMD</a> 共同創辦人，目前在台灣擔任全職開發者。

喜歡做 [side projects](/projects)，也喜歡探索[新點子](https://github.com/users/Yukaii/projects/1)。

你可以在 <a href="https://github.com/Yukaii" target="_blank" rel="noreferrer noopener">GitHub</a> 和 <a href="https://twitter.com/yukaii_h" target="_blank" rel="noreferrer noopener">Twitter</a> 找到我。`,
    projectsAnnouncement: `# 專案

這裡整理了我做過的一些專案。

如果想看更早期的作品，請到 [GitHub](https://github.com/Yukaii)，或瀏覽 [早期作品列表](./oldProjects)。`,
    postRow: {
      unreadLabel: '你還沒讀過這篇文章。',
      postedOn: (postNumber, date) => `#${postNumber} 發佈於 ${date}`,
    },
    post: {
      coverImageAlt: '文章封面',
      noteLinkLabel: '查看原始筆記',
      publishedWithHackmdPrefix: '本篇文章驕傲地使用',
      publishedLinkLabel: '發佈',
      giscusLang: 'zh-TW',
    },
    siteSearch: {
      open: '搜尋',
      placeholder: '搜尋文章與頁面',
      loading: '搜尋索引載入中…',
      pageLabel: '頁面',
      postLabel: '文章',
      empty: (query) => `找不到符合「${query}」的結果。`,
    },
    shortcuts: {
      openHelp: '鍵盤快捷鍵',
      title: '鍵盤快捷鍵',
      description: '快速查看網站導覽操作。',
      shortcutLabel: '按鍵',
      actionLabel: '功能',
      navigationSection: '頁面導覽',
      postsSection: '文章列表',
      historySection: '返回',
      scrollSection: '捲動',
      goHome: '前往首頁',
      goPosts: '前往文章',
      goProjects: '前往專案',
      goAbout: '前往關於',
      focusNextPost: '移動到下一篇文章',
      focusPreviousPost: '移動到上一篇文章',
      openFocusedPost: '開啟目前文章',
      focusSearch: '聚焦搜尋',
      goBack: '返回上一頁',
      scrollToTop: '聚焦第一篇文章',
      scrollToBottom: '聚焦最後一篇文章',
      halfPageDown: '向下捲動半頁',
      halfPageUp: '向上捲動半頁',
      closeHelp: '關閉說明',
      scopeNote:
        '文章列表快捷鍵可在首頁與文章列表頁使用。搜尋快捷鍵會優先聚焦目前可見的頁面搜尋欄，否則開啟站內搜尋。',
    },
  },
}

export function normalizeLocale(locale?: string): AppLocale {
  return locale === 'zh-TW' ? 'zh-TW' : DEFAULT_LOCALE
}

export function getMessages(locale?: string): Messages {
  return messages[normalizeLocale(locale)]
}

export function getAlternateOpenGraphLocales(locale?: string): string[] {
  const currentLocale = normalizeLocale(locale)

  return LOCALES.filter((value) => value !== currentLocale).map(
    (value) => messages[value].openGraphLocale,
  )
}

export function getDayjsLocale(locale?: string): string {
  return normalizeLocale(locale) === 'zh-TW' ? 'zh-tw' : 'en'
}

export function getLocalizedPath(path: string, locale?: string): string {
  const currentLocale = normalizeLocale(locale)
  const normalizedPath =
    path === '' ? '/' : path.startsWith('/') ? path : `/${path}`

  if (currentLocale === DEFAULT_LOCALE) {
    return normalizedPath
  }

  return normalizedPath === '/'
    ? `/${currentLocale}`
    : `/${currentLocale}${normalizedPath}`
}

export function stripLocalePrefix(path: string): string {
  if (path === '/zh-TW' || path.startsWith('/zh-TW/')) {
    return path.slice('/zh-TW'.length) || '/'
  }

  if (path === '/en' || path.startsWith('/en/')) {
    return path.slice('/en'.length) || '/'
  }

  return path || '/'
}

export function switchLocalePath(path: string, locale?: string): string {
  return getLocalizedPath(stripLocalePrefix(path), locale)
}
