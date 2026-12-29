# 最终采用「M5 纵列翼片（浅底主色）」并以静态内联 SVG 渲染官网 Logo

经过最终复核，我们将官方品牌标识从原定的「`06` 三向合榫（深底）」正式切换为「`M5` 纵列翼片（浅底主色：`#f3efe9` 暖燕麦底 + `#26221e` 深炭褐翼片 + `#b85d19` 焦糖基准带）」，同时将官网导航栏 `BrandMark` 从远程拉取 `https://github.com/renhetech.png` 改为**直接内联静态纯代码 SVG**（约 0.7 KB，gzip 后约 0.25 KB）。此举消除了首屏外部图片请求、闪烁与限流依赖，使官网 Logo 在任何网络环境与高分屏下都能首帧瞬时清晰呈现，并与 GitHub `@renhetech` 头像、网站 `favicon` 和 `apple-touch-icon` 保持 100% 视觉统一。

## 备选方案（Considered Options）

- **延续 `BrandMark` 实时拉取 `github.com/renhetech.png`**：虽然换头像可免构建同步，但首屏依赖外部域名往返与 CDN 缓存，在中国大陆访问时可能出现延迟或回退占位字母 `R`。
- **继续采用 `06 三向合榫`（深底）**：结构稳固，但用户最终更偏好 `M5 纵列翼片` 在浅底主色下兼具精密工程感与轻盈阅读感。

## 影响与后果（Consequences）

- 后续若再次更换正式 Logo，除上传 GitHub `@renhetech` 头像外，需同步更新 `scripts/generate-brand-assets.mjs` 与 `src/components/BrandMark.tsx` 中的内联 SVG 并重新构建推送官网。
- 品牌资产展厅（`renhetech/brand-gallery`）仍完整保留全部 14 款晋级方案，顶部导航栏 Logo 改为随当前所选方案与配色模式实时联动。
