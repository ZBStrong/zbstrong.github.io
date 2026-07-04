# Ruixi Zou Academic Site

这是一个无依赖的静态学术主页工程，当前版本采用更简洁的公开学术主页结构，只保留 `About / Publications / Contact` 三条主线，并避免把申请材料直接公开到网站目录。

## 目录结构

- `index.html`：页面结构与语义标签
- `styles.css`：整体视觉、响应式布局与动效
- `data.js`：个人信息、论文、新闻和公开范围等内容数据
- `main.js`：把结构化内容渲染到页面并处理滚动高亮
- `assets/`：当前仅保留站点图标等轻量静态资源；不再放申请材料 PDF

## 本地预览

在网站目录运行：

```bash
cd /Users/tracy/Research/zbstrong.github.io
python3 -m http.server 4173
```

然后在浏览器打开：

```text
http://127.0.0.1:4173
```

## 后续修改建议

- 改内容时优先编辑 `data.js`，大多数文字内容都集中在这里，后续微调最方便。
- 如果后续补到公开论文链接、GitHub、Google Scholar，可以直接往 `data.js` 的链接字段里加。
- 如果某篇论文之后有稳定的官方落地页，可以把它从 `Selected Accepted Work` 挪到正式 `Authored Publications`。
- 如果想继续精简页面，只需要改 `index.html` 的区块和 `main.js` 的对应渲染函数，不必动整体样式框架。

## 当前公开策略

当前站点公开的是：

- 官方论文页、DOI、OpenReview、arXiv、公开代码或数据仓库
- 简要研究方向、论文状态和公开可说的学术信息

当前站点不公开的是：

- `CV`、`Research Proposal`、成绩单、推荐信、证件、联系方式中的电话等
- 尚未有稳定公开入口的内部草稿、申请材料或敏感项目文件
