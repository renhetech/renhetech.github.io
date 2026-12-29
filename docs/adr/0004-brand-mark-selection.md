# 采用「06 三向合榫」作为现行品牌标识并保留 14 款晋级方案档案

经过五轮纯代码几何原型迭代，我们选定「`06` 三向合榫（Tri-Lock Joinery）」（三根 120° 旋转等距梁柱围合中央焦糖圆核）作为东阳韧核科技有限公司（`RenheTech`）现行正式品牌标识，同步用于 GitHub `@renhetech` 头像、官网 `BrandMark`（自动拉取 GitHub 头像）以及网站 `favicon` / `apple-touch-icon` 资产。全部 **14 款晋级候选方案**（`06 · N5 · N7 · L1–L4 · S2 · M1–M3 · M5 · M6 · M8`）归档并发布至独立仓库 `renhetech/brand-gallery` 的 GitHub Pages，供后续随时在线浏览或切换；配色延续官网既定的「燕麦与焦糖（`#26221e` / `#f3efe9` / `#fdfcfa` / `#b85d19` / `#d98a4e`）」。

## 备选方案（Considered Options）

- **单字母 `R` 或通用等距立方体**：视觉过于单薄或高度同质化，缺乏企业标识的独立识别度，明确否决。
- **把原型评审面板长期留在官网 `main` 分支**：会增加官网维护噪音与代码体积，因此将原型代码留档至独立分支与 `renhetech/brand-gallery` 静态展厅，主站仅保留正式图标资产。

## 影响与后果（Consequences）

- 品牌矢量源与高清位图通过 `scripts/generate-brand-assets.mjs` 统一以纯代码生成并输出至 `brand/`，确保后续调整配色、字标或切换至其他晋级方案时可一键复现。
- 因 `BrandMark.tsx` 直接读取 `https://github.com/renhetech.png?size=96`，未来若决定切换其他晋级 Logo，只需更新 GitHub 头像、重新运行导出脚本并同步 `public/favicon.svg` 即可全局生效。
