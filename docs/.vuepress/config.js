module.exports = {
  markdown: {
    linkify: true,
    extractHeaders: ['h2', 'h3', 'h4'],
    extendMarkdown: (md) => {
      // GFM：GitHub Alert、任务列表、脚注（表格/删除线/自动链接为内置）
      md.use(require('./markdown-it-gfm-alert'))
      md.use(require('markdown-it-task-lists'), { enabled: true })
      md.use(require('markdown-it-footnote'))
    },
  },
  head: [
    ['script', {}, 'window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };'],
    ['script', { defer: true, src: '/_vercel/insights/script.js' }],
  ],
  lang: 'zh-CN',
  title: 'Redmi K70刷机包自助刷机教程',
  description: 'Redmi K70 刷机包付费注意事项及自助刷机教程',
  themeConfig: {
    nav: [
      { text: '教程', link: '/guide/' },
      { text: '更新日志', link: '/changelog' },
      { text: '关于项目', link: '/about' },
    ],
    sidebar: [
      {
        title: '教程',
        collapsable: false,
        children: [
          ['/guide/#本rom的优势及亮点', '本ROM的优势及亮点'],
          ['/guide/#已知问题', '已知问题'],
          ['/guide/#如何付费购买', '如何付费购买？'],
          {
            title: '自助刷机教程',
            collapsable: false,
            children: [
              ['/guide/#正式开始刷机', '正式开始刷机'],
              ['/guide/#先说线刷', '线刷教程'],
              ['/guide/#卡刷教程', '卡刷教程'],
            ],
          },
          ['/guide/#刷入id包', '刷入ID包'],
          ['/guide/#恢复系统app', '恢复系统App'],
          ['/guide/#可以增加体验的设置', '可以增加体验的设置'],
          ['/guide/#恭喜你-刷机成功', '恭喜你，刷机成功！'],
        ],
      },
    ],
    // 教程为单页文档，侧边栏手动分栏，子项为章节锚点电梯
    sidebarDepth: 0,
  },
}
