/**
 * Reproducible pure-code brand asset generator for 东阳韧核科技有限公司 (RenheTech).
 * Final Official Mark: M5 纵列翼片 (Vertical Fin Array) — Light Primary (浅底主色)
 * Palette: 燕麦与焦糖 (Oat Linen & Burnt Caramel) — matches src/index.css
 *
 * Usage: node scripts/generate-brand-assets.mjs
 * Outputs clean SVG source assets into brand/svg/ and syncs public/favicon.svg.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SVG_DIR = path.join(ROOT, 'brand', 'svg');
const PUBLIC_DIR = path.join(ROOT, 'public');

export const PALETTE = {
  charcoal: '#26221e',
  charcoalDark: '#1c1a18',
  oat: '#f3efe9',
  ivory: '#fdfcfa',
  caramel: '#b85d19',
  caramelLight: '#d98a4e',
  muted: '#817669',
  mutedDark: '#8e8477',
  border: '#dbd2c6',
};

/**
 * Pure geometric definition of the official RenheTech Brand Mark (M5 纵列翼片).
 * Five precision vertical machined fins intersected by a horizontal burnt-caramel datum bar.
 * Note: uses explicit upper/lower split rectangles so transparent exports need zero background fill!
 */
export function markInnerSvg({ primary, core }) {
  return [
    // Upper fins (above datum gap y=58.5)
    `<rect x="24" y="46" width="11" height="12.5" rx="2.5" fill="${primary}"/>`,
    `<rect x="41" y="30" width="11" height="28.5" rx="2.5" fill="${primary}"/>`,
    `<rect x="58.5" y="22" width="11" height="36.5" rx="2.5" fill="${primary}"/>`,
    `<rect x="76" y="30" width="11" height="28.5" rx="2.5" fill="${primary}"/>`,
    `<rect x="93" y="46" width="11" height="12.5" rx="2.5" fill="${primary}"/>`,
    // Horizontal caramel datum slice
    `<rect x="24" y="60.5" width="80" height="7" rx="2" fill="${core}"/>`,
    // Lower fins (below datum gap y=69.5)
    `<rect x="24" y="69.5" width="11" height="22.5" rx="2.5" fill="${primary}"/>`,
    `<rect x="41" y="69.5" width="11" height="28.5" rx="2.5" fill="${primary}"/>`,
    `<rect x="58.5" y="69.5" width="11" height="36.5" rx="2.5" fill="${primary}"/>`,
    `<rect x="76" y="69.5" width="11" height="28.5" rx="2.5" fill="${primary}"/>`,
    `<rect x="93" y="69.5" width="11" height="22.5" rx="2.5" fill="${primary}"/>`,
  ].join('\n  ');
}

export function buildMarkSvg({
  size = 512,
  bg = null,
  primary,
  core,
  borderRadius = 0,
  title = 'RenheTech Brand Mark — Vertical Fin Array',
}) {
  const bgNode = bg
    ? `  <rect width="128" height="128"${borderRadius > 0 ? ` rx="${borderRadius}"` : ''} fill="${bg}"/>\n`
    : '';
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128" fill="none" role="img" aria-label="${title}">`,
    bgNode + `  ${markInnerSvg({ primary, core })}`,
    `</svg>`,
  ].join('\n');
}

function buildHorizontalLockup({
  width = 640,
  height = 180,
  bg = null,
  markBg,
  markStroke = null,
  markPrimary,
  markCore,
  textPrimary,
  textSub,
  mode = 'bilingual',
}) {
  const fontZh = "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  const fontEn = "'Inter', system-ui, -apple-system, sans-serif";
  const fontMono = "Consolas, 'JetBrains Mono', 'Segoe UI', monospace";
  const bgNode = bg ? `  <rect width="${width}" height="${height}" fill="${bg}"/>\n` : '';
  const iconX = mode === 'legal' ? 44 : 56;
  const iconSize = 104;
  const iconY = Math.round((height - iconSize) / 2);
  const textX = iconX + iconSize + 34;
  const strokeAttr = markStroke ? ` stroke="${markStroke}" stroke-width="2"` : '';

  let textSvg = '';
  if (mode === 'bilingual') {
    textSvg = [
      `  <text x="${textX}" y="${height / 2 - 4}" fill="${textPrimary}" font-family="${fontZh}" font-size="52" font-weight="700" letter-spacing="1">韧核科技</text>`,
      `  <text x="${textX + 2}" y="${height / 2 + 34}" fill="${textSub}" font-family="${fontMono}" font-size="18" font-weight="500" letter-spacing="5.5">RENHETECH</text>`,
    ].join('\n');
  } else if (mode === 'zh') {
    textSvg = `  <text x="${textX}" y="${height / 2 + 19}" fill="${textPrimary}" font-family="${fontZh}" font-size="54" font-weight="700" letter-spacing="2">韧核科技</text>`;
  } else if (mode === 'en') {
    textSvg = `  <text x="${textX}" y="${height / 2 + 19}" fill="${textPrimary}" font-family="${fontEn}" font-size="50" font-weight="700" letter-spacing="3.5">RENHETECH</text>`;
  } else {
    textSvg = [
      `  <text x="${textX}" y="${height / 2 - 4}" fill="${textPrimary}" font-family="${fontZh}" font-size="40" font-weight="700" letter-spacing="1">东阳韧核科技有限公司</text>`,
      `  <text x="${textX + 2}" y="${height / 2 + 30}" fill="${textSub}" font-family="${fontEn}" font-size="16" font-weight="500" letter-spacing="0.4">Dongyang Renhe Technology Co., Ltd.</text>`,
    ].join('\n');
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">`,
    bgNode +
      `  <g transform="translate(${iconX} ${iconY}) scale(${iconSize / 128})">\n` +
      `    <rect width="128" height="128" rx="24" fill="${markBg}"${strokeAttr}/>\n` +
      `    ${markInnerSvg({ primary: markPrimary, core: markCore }).replaceAll('\n  ', '\n    ')}\n` +
      `  </g>`,
    textSvg,
    `</svg>`,
  ].join('\n');
}

function buildStackedLockup({ bg = null, markBg, markStroke = null, markPrimary, markCore, textPrimary, textSub }) {
  const fontZh = "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  const fontMono = "Consolas, 'JetBrains Mono', 'Segoe UI', monospace";
  const bgNode = bg ? `  <rect width="420" height="420" fill="${bg}"/>\n` : '';
  const strokeAttr = markStroke ? ` stroke="${markStroke}" stroke-width="2"` : '';
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" viewBox="0 0 420 420" fill="none">`,
    bgNode +
      `  <g transform="translate(130 62) scale(${160 / 128})">\n` +
      `    <rect width="128" height="128" rx="24" fill="${markBg}"${strokeAttr}/>\n` +
      `    ${markInnerSvg({ primary: markPrimary, core: markCore }).replaceAll('\n  ', '\n    ')}\n` +
      `  </g>`,
    `  <text x="210" y="286" text-anchor="middle" fill="${textPrimary}" font-family="${fontZh}" font-size="42" font-weight="700" letter-spacing="2">韧核科技</text>`,
    `  <text x="210" y="320" text-anchor="middle" fill="${textSub}" font-family="${fontMono}" font-size="16" font-weight="500" letter-spacing="5">RENHETECH</text>`,
    `  <text x="210" y="356" text-anchor="middle" fill="${textSub}" font-family="${fontZh}" font-size="15" font-weight="400" letter-spacing="1.2">东阳韧核科技有限公司</text>`,
    `</svg>`,
  ].join('\n');
}

function buildSocialPreviewSvg() {
  const fontZh = "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  const fontEn = "'Inter', system-ui, sans-serif";
  const fontMono = "Consolas, 'JetBrains Mono', 'Segoe UI', monospace";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" viewBox="0 0 1280 640" fill="none">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(84,68,52,0.06)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1280" height="640" fill="${PALETTE.oat}"/>
  <rect width="1280" height="640" fill="url(#grid)"/>
  <rect x="44" y="44" width="1192" height="552" stroke="${PALETTE.border}" stroke-width="1.5"/>
  <rect x="44" y="44" width="1192" height="4" fill="${PALETTE.caramel}"/>

  <g transform="translate(116 178) scale(${260 / 128})">
    <rect width="128" height="128" rx="22" fill="${PALETTE.ivory}" stroke="${PALETTE.border}" stroke-width="1.5"/>
    ${markInnerSvg({ primary: PALETTE.charcoal, core: PALETTE.caramel }).replaceAll('\n  ', '\n    ')}
  </g>

  <text x="440" y="250" fill="${PALETTE.caramel}" font-family="${fontMono}" font-size="18" font-weight="600" letter-spacing="4">GITHUB.COM/RENHETECH</text>
  <text x="440" y="330" fill="${PALETTE.charcoal}" font-family="${fontZh}" font-size="68" font-weight="700" letter-spacing="2">韧核科技</text>
  <text x="440" y="388" fill="#564d44" font-family="${fontEn}" font-size="24" font-weight="500" letter-spacing="0.4">Dongyang Renhe Technology Co., Ltd.</text>
  <text x="440" y="444" fill="${PALETTE.muted}" font-family="${fontZh}" font-size="22" font-weight="400" letter-spacing="0.8">务实 · 克制 · 高性能 · 可信赖的软件交付</text>
</svg>`;
}

async function main() {
  await fs.mkdir(SVG_DIR, { recursive: true });
  await fs.mkdir(PUBLIC_DIR, { recursive: true });

  const outputs = new Map([
    // Square & rounded marks — Light Primary is now the canonical official look!
    ['mark-light-square.svg', buildMarkSvg({ size: 512, bg: PALETTE.oat, primary: PALETTE.charcoal, core: PALETTE.caramel, borderRadius: 0 })],
    ['mark-light-rounded.svg', buildMarkSvg({ size: 512, bg: PALETTE.oat, primary: PALETTE.charcoal, core: PALETTE.caramel, borderRadius: 24 })],
    ['mark-dark-square.svg', buildMarkSvg({ size: 512, bg: PALETTE.charcoal, primary: PALETTE.ivory, core: PALETTE.caramelLight, borderRadius: 0 })],
    ['mark-dark-rounded.svg', buildMarkSvg({ size: 512, bg: PALETTE.charcoal, primary: PALETTE.ivory, core: PALETTE.caramelLight, borderRadius: 24 })],
    ['mark-caramel-square.svg', buildMarkSvg({ size: 512, bg: PALETTE.caramel, primary: PALETTE.ivory, core: PALETTE.charcoal, borderRadius: 0 })],
    ['mark-transparent-dark.svg', buildMarkSvg({ size: 512, bg: null, primary: PALETTE.charcoal, core: PALETTE.caramel })],
    ['mark-transparent-light.svg', buildMarkSvg({ size: 512, bg: null, primary: PALETTE.ivory, core: PALETTE.caramelLight })],
    ['mark-mono-black.svg', buildMarkSvg({ size: 512, bg: null, primary: '#1c1a18', core: '#1c1a18' })],
    ['mark-mono-white.svg', buildMarkSvg({ size: 512, bg: null, primary: '#fdfcfa', core: '#fdfcfa' })],

    // Horizontal lockups
    ['lockup-horizontal-bilingual-light.svg', buildHorizontalLockup({ width: 560, height: 176, bg: PALETTE.oat, markBg: PALETTE.ivory, markStroke: PALETTE.border, markPrimary: PALETTE.charcoal, markCore: PALETTE.caramel, textPrimary: PALETTE.charcoal, textSub: PALETTE.muted, mode: 'bilingual' })],
    ['lockup-horizontal-bilingual-dark.svg', buildHorizontalLockup({ width: 560, height: 176, bg: PALETTE.charcoalDark, markBg: PALETTE.oat, markPrimary: PALETTE.charcoal, markCore: PALETTE.caramel, textPrimary: PALETTE.ivory, textSub: PALETTE.mutedDark, mode: 'bilingual' })],
    ['lockup-horizontal-bilingual-transparent.svg', buildHorizontalLockup({ width: 560, height: 176, bg: null, markBg: PALETTE.oat, markStroke: PALETTE.border, markPrimary: PALETTE.charcoal, markCore: PALETTE.caramel, textPrimary: PALETTE.charcoal, textSub: PALETTE.muted, mode: 'bilingual' })],
    ['lockup-horizontal-zh-light.svg', buildHorizontalLockup({ width: 490, height: 176, bg: PALETTE.oat, markBg: PALETTE.ivory, markStroke: PALETTE.border, markPrimary: PALETTE.charcoal, markCore: PALETTE.caramel, textPrimary: PALETTE.charcoal, textSub: PALETTE.muted, mode: 'zh' })],
    ['lockup-horizontal-en-light.svg', buildHorizontalLockup({ width: 590, height: 176, bg: PALETTE.oat, markBg: PALETTE.ivory, markStroke: PALETTE.border, markPrimary: PALETTE.charcoal, markCore: PALETTE.caramel, textPrimary: PALETTE.charcoal, textSub: PALETTE.muted, mode: 'en' })],
    ['lockup-horizontal-legal-light.svg', buildHorizontalLockup({ width: 700, height: 176, bg: PALETTE.oat, markBg: PALETTE.ivory, markStroke: PALETTE.border, markPrimary: PALETTE.charcoal, markCore: PALETTE.caramel, textPrimary: PALETTE.charcoal, textSub: PALETTE.muted, mode: 'legal' })],

    // Stacked lockups
    ['lockup-stacked-light.svg', buildStackedLockup({ bg: PALETTE.oat, markBg: PALETTE.ivory, markStroke: PALETTE.border, markPrimary: PALETTE.charcoal, markCore: PALETTE.caramel, textPrimary: PALETTE.charcoal, textSub: PALETTE.muted })],
    ['lockup-stacked-dark.svg', buildStackedLockup({ bg: PALETTE.charcoalDark, markBg: PALETTE.oat, markPrimary: PALETTE.charcoal, markCore: PALETTE.caramel, textPrimary: PALETTE.ivory, textSub: PALETTE.mutedDark })],

    // Social preview banner (light oat primary)
    ['social-preview-1280x640.svg', buildSocialPreviewSvg()],
  ]);

  for (const [filename, content] of outputs) {
    await fs.writeFile(path.join(SVG_DIR, filename), content, 'utf8');
  }

  // Sync public/favicon.svg (compact rounded oat squircle mark for browser tab)
  const faviconSvg = buildMarkSvg({
    size: 64,
    bg: PALETTE.oat,
    primary: PALETTE.charcoal,
    core: PALETTE.caramel,
    borderRadius: 24,
  });
  await fs.writeFile(path.join(PUBLIC_DIR, 'favicon.svg'), faviconSvg, 'utf8');

  console.log(`Generated ${outputs.size} M5 SVGs in brand/svg/ and synced public/favicon.svg.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
