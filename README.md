# Redmi K70 ColorOS 17 文档站

VuePress 1.x 工程，内容为 Redmi K70 刷机包付费注意事项及自助刷机教程。

## 开发

```bash
npm install
npm run docs:dev
```

## 构建

```bash
npm run docs:build
```

构建产物在 `docs/.vuepress/dist/`。

## 结构

- `docs/README.md`：根路径重定向到教程页
- `docs/guide/`：教程单页文档与配图（`assets/`），侧边栏为章节锚点电梯
- `docs/changelog.md`：更新日志
- `docs/about.md`：关于项目
- `docs/.vuepress/config.js`：站点与侧边栏配置
