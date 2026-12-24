# 博客写作说明

原 CUDA 教程仍位于 `static/blog/kernelbench-cuda-100/`，原网址不变。普通博文使用 Hugo Markdown，博客首页将自动按日期汇总已发布文章。

## 编辑第一篇文章

打开 `content/blog/my-first-post/index.md`，修改标题、日期、摘要及正文。可以把目录 `my-first-post` 改成希望使用的英文 URL 名称；图片等资源放在同一文章目录内。

新增文章时，复制该目录，或在项目根目录执行：

```bash
hugo new content blog/new-post/index.md
```

## 实时预览

使用与 GitHub Actions 一致的 Hugo 0.171.1 extended（`hugo version` 可查看版本）。

- 在 VS Code / Codespaces 中打开 Markdown，按 Cmd+K，然后按 V，在右侧查看 Markdown 预览；也可以在命令面板选择 Markdown: Open Preview to the Side。
- 要预览最终网页，本地运行 `hugo server -D`，打开 http://localhost:1313/blog/。
- 在 GitHub Codespaces 的终端中，可运行：

```bash
hugo server -D --bind 0.0.0.0 --port 1313 \
  --baseURL "https://${CODESPACE_NAME}-1313.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}/" \
  --appendPort=false --liveReloadPort 443
```

在 Ports 面板转发 1313 端口，保持端口为 Private，打开预览 URL 的 `/blog/`。保存 Markdown 后 Hugo 会重新渲染页面。

## 发布

完成文章后将 `draft: true` 改为 `draft: false`，提交并推送到 main；GitHub Actions 会部署。草稿不会出现在正式网站，但公开仓库里已提交的草稿源文件仍然可见。

## 阅读量

正式站点各页面通过 hits.sh 的图片徽章独立统计近似访问次数（不是独立访客数），不追溯历史访问。仅生产域名计数，不加载第三方脚本，不发送页面查询参数或来源地址；请求图片时第三方服务仍会接收正常网络请求信息。尊重浏览器 DNT/GPC 信号，服务不可用时隐藏徽章。新 Markdown 博文自动继承模板，无需复制代码。
