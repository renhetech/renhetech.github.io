# 通过双端原生自动构建同步 GitHub Pages 与 Cloudflare Pages

我们将官网源码托管于 `renhetech/renhetech.github.io` 个人主页仓库，采用 GitHub Actions 构建并发布 GitHub Pages，同时让 Cloudflare Pages 通过原生 Git 集成绑定同一仓库实现推送即自动同步构建。相比在 GitHub Actions 中调用 `wrangler pages deploy`，原生 Git 集成免去了长期保存 Cloudflare API Token 的密钥管理负担与权限泄露风险，两端构建职责清晰解耦。

## 备选方案（Considered Options）

- **GitHub Actions 单点推送 Cloudflare Pages**：可在一次流水线中原子性地发布两端，但必须在 GitHub Secrets 中维护长期有效的 `CLOUDFLARE_API_TOKEN` 与 Account ID；若未来 Cloudflare 授权策略受限，可作为兜底方案回退启用。

## 影响与后果（Consequences）

- 每次推送到 `main` 分支后，GitHub Pages 与 Cloudflare Pages 将分别触发独立构建，两者上线时间可能存在数秒至数十秒的微小差异。
- `renhe123.cn` 自定义域名暂不绑定，配置与元信息中仅预留切换位；后续确认归属与备案策略后再于 Cloudflare Pages 控制台绑定。
