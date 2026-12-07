# applicableai.notes

一个零依赖的静态 AI 实践知识库，记录 Codex、OpenAI API、DeepSeek、CCSwitch、GitHub 与可复用工作流。

线上地址：<https://dingbr123.github.io/applicableai.notes/>

## 功能

- 中文全文搜索（标题、摘要、标签与关键词）
- Codex / API / CCSwitch / Workflow / GitHub 专题筛选
- DeepSeek 原生 Responses API 与 Codex + CCSwitch 接入
- GitHub CLI、Actions、Pull Request 与 Pages 协作流程
- 深链接文章页与自动目录
- 深浅色主题、键盘搜索、代码一键复制
- 响应式布局和基础无障碍支持
- 阅读状态与推荐路径进度保存在浏览器 `localStorage`
- GitHub Pages 自动发布

## 本地预览

在仓库根目录运行：

```powershell
py -m http.server 8080
```

然后访问 `http://localhost:8080`。

请不要直接双击 `index.html` 来验证完整站点。用本地服务器更接近 GitHub Pages 的加载方式。

## 添加笔记

编辑 `assets/content.js`，在 `window.AAN_ARTICLES` 数组中增加一条记录。正文使用可信任的 HTML：

```js
{
  id: "my-note",
  title: "笔记标题",
  description: "一句话摘要",
  category: "workflow",
  tag: "实践",
  read: 5,
  date: "2026-12-07",
  keywords: ["关键词"],
  sources: [
    { label: "官方文档", url: "https://example.com" }
  ],
  html: `
    <h2>第一节</h2>
    <p>笔记内容。</p>
  `
}
```

主题颜色和名称位于同文件顶部的 `window.AAN_CATEGORIES`。

## 发布到 GitHub Pages

仓库已经包含 `.github/workflows/pages.yml`：

1. 在 GitHub 创建仓库并推送 `main` 分支。
2. 打开 `Settings → Pages`。
3. 在 `Build and deployment` 中将 `Source` 选择为 `GitHub Actions`。
4. 打开 `Actions` 页面，等待 `Deploy static notes` 成功。
5. 在 Pages 设置中查看公开地址。

项目页地址通常是：

```text
https://<github-username>.github.io/<repository-name>/
```

当前仓库发布地址为 `https://dingbr123.github.io/applicableai.notes/`。

站点内部资源均使用相对路径，因此无需修改即可发布到账号主站或项目子路径。

## 自定义域名

若要使用 `applicableai.notes` 或子域名：

1. 在 Pages 设置中填写域名。
2. 按 GitHub 提供的值配置 DNS。
3. 将仓库中的 `CNAME` 文件内容设为该域名。
4. DNS 生效后启用 `Enforce HTTPS`。

不要在没有配置 DNS 的情况下提前提交错误的 `CNAME`。

## 内容边界

模型 ID、API 参数、CLI 配置和第三方工具界面会持续变化。文章中的占位符 `<AVAILABLE_MODEL_ID>` 应替换为你当前账号可用且官方文档列出的模型 ID。第三方中转服务的可用性和数据政策由各服务方负责。

## 验证

```powershell
node --check assets/app.js
node --check assets/content.js
py -m http.server 8080
```

发布前请检查首页、文章深链接、搜索、专题筛选、代码复制、手机宽度和浅深色主题。

## License

站点代码使用 MIT License。文章内容除非另有标注，版权归 applicableai.notes 所有。
