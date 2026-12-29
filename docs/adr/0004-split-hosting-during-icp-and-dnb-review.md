# 邓白氏核验与 ICP 备案并行期间采用分域分流托管

因 `renhe123.cn` 同时承担腾讯企业邮与邓白氏核验官网入口，而 `rh888.cn` 正在阿里云办理首次 ICP 备案（订单 `2031914882073`，待提交管局），我们决定不再维持 ADR 0002 中“自定义域名暂不绑定”的状态，改为分域分流托管：`renhe123.cn`（含 `www`）与 `rh88.cn` 将 DNS 迁移至 Cloudflare 并绑定 `renhetech.pages.dev`（无损保留 `renhe123.cn` 的腾讯企业邮 MX 记录 `mxbiz1/2.qq.com`）；`rh888.cn`（含 `www`）的静态站点预部署于杭州阿里云 ECS（复用现有 Caddy，路径 `/var/www/renhetech-site`，`HTTP-only` 且不碰 `api.rh888.cn`），待 ICP 备案号下发后再切公网 DNS、启用 HTTPS 并补充页脚备案号；`renhetech.github.io` 保留作为源码与海外镜像。

## 备选方案（Considered Options）

- **在备案通过前将三个域名全部指向杭州阿里云 ECS**：阿里云会对所有未在本账号接入备案的域名自动拦截 80/443 端口（HTTP 与 HTTPS 均不可达），会直接导致邓白氏审核失败并影响备案观感。
- **仅使用 GitHub Pages 绑定 `renhe123.cn`**：免迁移新网 NS，但 GitHub Pages 单仓库仅支持绑定一个自定义域名，无法统一承接 `rh88.cn` 且国内访问偏慢。

## 影响与后果（Consequences）

- 邓白氏审核全程可通过 `https://renhe123.cn` 与 `https://www.renhe123.cn` 稳定访问官网，腾讯企业邮收发零中断。
- 杭州 ECS 复用既有 Caddy（未新增常驻进程），静态产物仅占用约 `340 KB` 磁盘，不影响既有 `fitness-mvp`（`api.rh888.cn`）。
- 备案 `2031914882073` 通过前，不得修改 `rh888.cn` 根域名/`www` 公网 DNS，也不得把 `renhe123.cn` / `rh88.cn` 直接切到杭州 ECS 80/443；后续如需三域全回杭州，须先在阿里云补办「新增网站备案」。
