<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import { PRIMARY_SCHEMES, useTheme } from "@/composables/theme";
import { iconNames } from "@/icons/icons";

interface Family {
  tone: string;
  name: string;
  role: string;
  token: string;
  shades: string[];
  steps?: string[];
}

const FAMILIES: Family[] = [
  {
    "tone": "brand",
    "name": "主色",
    "role": "主操作、选中态、品牌识别",
    "token": "--primary-* / --brand",
    "shades": []
  },
  {
    "tone": "blue",
    "name": "蓝 · 信息",
    "role": "数据、链接、信息提示",
    "token": "--blue / --indigo-*",
    "shades": [
      "#F1F3FE",
      "#E4E9FD",
      "#CCD5FA",
      "#A8B6F6",
      "#8294EF",
      "#6880F2",
      "#5568DF",
      "#3F4FC4",
      "#33409F",
      "#28327B"
    ]
  },
  {
    "tone": "green",
    "name": "青 · 成功",
    "role": "完成、健康、正向增长",
    "token": "--green / --mint-*",
    "shades": [
      "#EEF8F4",
      "#DAF0E8",
      "#B5E1D3",
      "#80CDB5",
      "#4EB795",
      "#2EA985",
      "#1F8A68",
      "#166B51",
      "#124F3D",
      "#0D392D"
    ]
  },
  {
    "tone": "gold",
    "name": "金 · 高亮",
    "role": "提醒、重点指标、鎏金强调",
    "token": "--gold / --amber-*",
    "shades": [
      "#FDF7EC",
      "#FAECD5",
      "#F4D8AA",
      "#ECBD78",
      "#E2A044",
      "#D28D32",
      "#C47A27",
      "#9C5B16",
      "#764411",
      "#55310D"
    ]
  },
  {
    "tone": "red",
    "name": "玫 · 危险",
    "role": "错误、退款、破坏性操作",
    "token": "--red / --rose-*",
    "shades": [
      "#FDF1F4",
      "#FBE0E6",
      "#F6C2CD",
      "#F09AAD",
      "#EC6E88",
      "#E25A77",
      "#D4536E",
      "#AB3654",
      "#842A42",
      "#601F31"
    ]
  },
  {
    "tone": "pink",
    "name": "粉 · 特殊",
    "role": "创意、活动、辅助强调",
    "token": "--pink / --blush-*",
    "shades": [
      "#FCF2F8",
      "#F8E2F0",
      "#F2C6E1",
      "#EA9FCB",
      "#E07DB4",
      "#D36CA4",
      "#C65F9A",
      "#9D4279",
      "#7A3460",
      "#572547"
    ]
  }
];
const NEUTRALS: Family = {
  "tone": "neutral",
  "name": "中性色 · 墨与纸",
  "role": "文本、描边、画布与分隔",
  "token": "--ink-* / --line-*",
  "steps": [
    "900",
    "800",
    "700",
    "600",
    "500",
    "400",
    "300",
    "200",
    "100",
    "50"
  ],
  "shades": [
    "#1D1D33",
    "#2B2B45",
    "#3F3F5A",
    "#5F5F78",
    "#74748D",
    "#9393AA",
    "#B4B4C8",
    "#D4D4E3",
    "#E6E6F2",
    "#F0F0F8"
  ]
};

const { state } = useTheme();
const currentScheme = computed(() => PRIMARY_SCHEMES.find((item) => item.key === state.primary) ?? PRIMARY_SCHEMES[0]);
const paletteFamilies = computed<Family[]>(() => [
  ...FAMILIES.map((family) => family.tone === 'brand' ? { ...family, name: `${currentScheme.value.name} · 主色`, token: '--primary-* / --brand', shades: currentScheme.value.shades } : family),
  NEUTRALS
]);
const contrast = ref('6.7:1');

function defaultStep(index: number) {
  return ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'][index] || String(index);
}
function isDarkColor(hex: string) {
  let c = hex.replace('#', '');
  if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
  const rgb = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((v) => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  const lum = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  return lum < 0.38;
}
function parseColor(value: string) {
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (!m) return { r: 0, g: 0, b: 0, a: 1 };
  const parts = m[1].split(',').map(Number);
  return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
}
function luminance(c: { r: number; g: number; b: number }) {
  const ch = [c.r, c.g, c.b].map((v) => {
    const n = v / 255;
    return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
function updateContrast() {
  if (typeof document === 'undefined') return;
  const probe = document.createElement('span');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText = 'position:absolute;width:1px;height:1px;visibility:hidden;pointer-events:none;';
  document.body.appendChild(probe);
  probe.style.color = 'var(--brand-deep)';
  const deep = parseColor(getComputedStyle(probe).color);
  probe.style.color = '';
  probe.style.backgroundColor = 'var(--surface)';
  const base = parseColor(getComputedStyle(probe).backgroundColor);
  probe.style.backgroundColor = 'var(--brand-soft)';
  const soft = parseColor(getComputedStyle(probe).backgroundColor);
  document.body.removeChild(probe);
  const alpha = Math.max(0, Math.min(1, soft.a));
  const blended = { r: soft.r * alpha + base.r * (1 - alpha), g: soft.g * alpha + base.g * (1 - alpha), b: soft.b * alpha + base.b * (1 - alpha) };
  const l1 = luminance(deep), l2 = luminance(blended);
  contrast.value = ((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2) + ':1';
}
onMounted(updateContrast);
watch(() => [state.theme, state.primary], () => nextTick(updateContrast));
</script>

<template>
  <div>
    <main class="site" id="main">

    <div class="page">

      <!-- ============================== HERO ============================== -->
      <section class="page-hero">
        <span class="eyebrow">Foundations · 设计基础</span>
        <h1 class="display display--md">先有规则，<br><span class="text-gradient">再有光。</span></h1>
        <p class="lead">所有组件与页面都生长自同一组 Token。这里定义「柔光渐层」的<strong>色彩、字体、间距、形状、光影、动效与无障碍底线</strong>，让每一次设计决策都有据可依。</p>
        <div class="hero-meta">
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-palette"></use></svg><b>6</b> 组色阶 · 70 个色值</span>
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-ruler"></use></svg><b>4pt</b> 间距基准</span>
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-layers"></use></svg><b>120+</b> CSS 变量</span>
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-check-circle"></use></svg><b>WCAG AA</b> 正文对比度</span>
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-sun"></use></svg><b>明暗</b> 双主题</span>
        </div>
      </section>

      <nav class="subnav" data-spy aria-label="设计基础章节">
        <a class="subnav__link" href="#color">01 色彩</a>
        <a class="subnav__link" href="#typography">02 字体</a>
        <a class="subnav__link" href="#spacing">03 间距与圆角</a>
        <a class="subnav__link" href="#elevation">04 光影与渐变</a>
        <a class="subnav__link" href="#motion">05 动效</a>
        <a class="subnav__link" href="#icons">06 图标</a>
        <a class="subnav__link" href="#accessibility">07 无障碍</a>
      </nav>

      <!-- ============================== 01 色彩 ============================== -->
      <section class="f-section" id="color" aria-labelledby="color-title">
        <header class="f-head">
          <div class="f-head__main">
            <span class="f-no">01</span>
            <div>
              <h2 class="f-title" id="color-title">色彩系统</h2>
              <p class="f-desc">六种语义色相，每组十级色阶（50 → 900）。浅色阶负责柔光染底与描边，深色阶负责文字、图标与强调；中性色负责承载全部信息。</p>
            </div>
          </div>
        </header>

        <div class="f-panel">
          <div class="f-panel__title">六种色相 × 十级色阶 <span>点击任意色块复制 Hex</span></div>
          <div class="palette-list" data-palette-root>
            <div v-for="family in paletteFamilies" :key="family.tone" class="palette-row" :data-tone="family.tone">
              <div class="palette-info">
                <b><i></i>{{ family.name }}</b>
                <span>{{ family.role }}</span>
                <code>{{ family.token }}</code>
              </div>
              <div class="swatches">
                <button
                  v-for="(hex, index) in family.shades"
                  :key="hex"
                  type="button"
                  class="swatch"
                  :data-copy="hex"
                  :data-tone="family.tone"
                  :aria-label="`复制色值 ${hex}`"
                >
                  <span class="swatch__chip" :class="isDarkColor(hex) ? 'is-dark' : 'is-light'" :style="{ '--sw': hex }">
                    <span class="swatch__step">{{ family.steps ? family.steps[index] : defaultStep(index) }}</span>
                  </span>
                  <span class="swatch__hex">{{ hex }}</span>
                </button>
              </div>
            </div>
          </div>
          <p class="f-note">在 CSS 中通过基础变量（如 <code>var(--primary-600)</code>）引用色阶，通过语义变量（如 <code>var(--brand)</code>、<code>var(--gold-soft)</code>）表达用途。不要在业务样式里直接写死 Hex，切换主色与明暗主题时组件会自动跟随。</p>
        </div>

        <div class="f-panel" style="margin-top:16px">
          <div class="f-panel__title">语义映射 <span>颜色永远为含义服务</span></div>
          <div class="semantic-grid">
            <div class="semantic-card" data-tone="brand">
              <span class="badge badge--solid"><span class="badge__dot"></span>Primary</span>
              <b>主色 · <span data-primary-name>{{ currentScheme.name }}</span></b>
              <p>主按钮、选中态、关键链接与品牌图形。</p>
              <code>--primary → --brand</code>
            </div>
            <div class="semantic-card" data-tone="blue">
              <span class="badge badge--solid"><span class="badge__dot"></span>Info</span>
              <b>信息 · 蓝</b>
              <p>数据图表、可点击信息与中性提示条。</p>
              <code>--info → --blue</code>
            </div>
            <div class="semantic-card" data-tone="green">
              <span class="badge badge--solid"><span class="badge__dot"></span>Success</span>
              <b>成功 · 青</b>
              <p>完成态、健康度与正向增长指标。</p>
              <code>--success → --green</code>
            </div>
            <div class="semantic-card" data-tone="gold">
              <span class="badge badge--solid"><span class="badge__dot"></span>Warning</span>
              <b>高亮 · 金</b>
              <p>重点指标、提醒与需要强调的 CTA。</p>
              <code>--warning → --gold</code>
            </div>
            <div class="semantic-card" data-tone="red">
              <span class="badge badge--solid"><span class="badge__dot"></span>Danger</span>
              <b>危险 · 玫</b>
              <p>错误、退款、风险与破坏性操作。</p>
              <code>--danger → --red</code>
            </div>
            <div class="semantic-card" data-tone="pink">
              <span class="badge badge--solid"><span class="badge__dot"></span>Special</span>
              <b>特殊 · 粉</b>
              <p>活动、创意内容与辅助性强调。</p>
              <code>--special → --pink</code>
            </div>
          </div>
          <p class="f-note">在任意容器上声明 <code>data-tone="green"</code>，内部的徽章、图标底座、提示条与柔光卡片会自动切换为对应语义色，无需逐个覆盖样式。</p>
        </div>
      </section>

      <!-- ============================== 02 字体 ============================== -->
      <section class="f-section" id="typography" aria-labelledby="type-title">
        <header class="f-head">
          <div class="f-head__main">
            <span class="f-no">02</span>
            <div>
              <h2 class="f-title" id="type-title">字体排印</h2>
              <p class="f-desc">中文使用系统苹方 / HarmonyOS Sans，西文与数字回退到 SF Pro。标题收紧字距，正文保持 1.65 倍行高，所有数据使用等宽数字。</p>
            </div>
          </div>
        </header>

        <div class="type-panel">
          <div class="type-specimen">
            <div class="type-specimen__big">Aa</div>
            <div>
              <div class="type-specimen__mid">
                <span class="type-specimen__cn">光，有层次。</span>
                <span class="type-specimen__en">PingFang SC · Semibold 600<br>SF Pro Display · Tabular Numerals</span>
              </div>
            </div>
          </div>
          <div class="type-table" role="table" aria-label="字体层级规范">
            <div class="type-row" role="row">
              <span class="type-row__name" role="cell">Display<small>展示标题</small></span>
              <span class="type-row__sample" role="cell" style="font-size:30px;font-weight:760;letter-spacing:-.045em">把光织进界面</span>
              <span class="type-row__spec" role="cell">42–68px · 760<br>1.08 · -0.04em</span>
            </div>
            <div class="type-row" role="row">
              <span class="type-row__name" role="cell">Heading 1<small>页面标题</small></span>
              <span class="type-row__sample" role="cell" style="font-size:23px;font-weight:750;letter-spacing:-.035em">一套完整的界面语言</span>
              <span class="type-row__spec" role="cell">32–46px · 750<br>1.15 · -0.03em</span>
            </div>
            <div class="type-row" role="row">
              <span class="type-row__name" role="cell">Heading 2<small>区块标题</small></span>
              <span class="type-row__sample" role="cell" style="font-size:19px;font-weight:740;letter-spacing:-.03em">六种色相，六种语气</span>
              <span class="type-row__spec" role="cell">24–32px · 740<br>1.25 · -0.03em</span>
            </div>
            <div class="type-row" role="row">
              <span class="type-row__name" role="cell">Heading 3<small>卡片标题</small></span>
              <span class="type-row__sample" role="cell" style="font-size:16px;font-weight:700;letter-spacing:-.02em">投产 ROI · 4.08</span>
              <span class="type-row__spec" role="cell">16–20px · 700<br>1.35 · -0.015em</span>
            </div>
            <div class="type-row" role="row">
              <span class="type-row__name" role="cell">Body<small>正文</small></span>
              <span class="type-row__sample" role="cell" style="font-size:14px;font-weight:500;letter-spacing:0">柔光渐层从卡片出发，长成一套语言。</span>
              <span class="type-row__spec" role="cell">14px · 500<br>1.65</span>
            </div>
            <div class="type-row" role="row">
              <span class="type-row__name" role="cell">Small<small>辅助说明</small></span>
              <span class="type-row__sample" role="cell" style="font-size:12.5px;font-weight:500;letter-spacing:0;color:var(--text-secondary)">整体成交 ÷ 整体消耗 · 不扣退款</span>
              <span class="type-row__spec" role="cell">13px · 500<br>1.55</span>
            </div>
            <div class="type-row" role="row">
              <span class="type-row__name" role="cell">Numeric<small>数据与金额</small></span>
              <span class="type-row__sample u-num" role="cell" style="font-size:17px;font-weight:740;letter-spacing:-.03em">¥7,948.80 · 63.00%</span>
              <span class="type-row__spec" role="cell">tabular-nums<br>font-feature tnum</span>
            </div>
          </div>
        </div>

        <div class="type-notes">
          <div class="type-note">
            <b><svg class="icon" aria-hidden="true"><use href="#i-type"></use></svg>中文与西文</b>
            <p>中文优先 PingFang SC / HarmonyOS Sans SC；西文回退 SF Pro、Segoe UI。不引入外链字体，保证离线与首屏速度。</p>
          </div>
          <div class="type-note">
            <b><svg class="icon" aria-hidden="true"><use href="#i-chart"></use></svg>数字必须对齐</b>
            <p>金额、百分比、表格数字统一使用 <code>tabular-nums</code> 与负字距，KPI 数值字重 740，强化“数据优先”。</p>
          </div>
          <div class="type-note">
            <b><svg class="icon" aria-hidden="true"><use href="#i-ruler"></use></svg>克制的字重</b>
            <p>全站只使用 400 / 500 / 600 / 700–760 四档字重。标题不小于正文，辅助信息不小于 11.5px。</p>
          </div>
        </div>
      </section>

      <!-- ============================== 03 间距与圆角 ============================== -->
      <section class="f-section" id="spacing" aria-labelledby="spacing-title">
        <header class="f-head">
          <div class="f-head__main">
            <span class="f-no">03</span>
            <div>
              <h2 class="f-title" id="spacing-title">间距与圆角</h2>
              <p class="f-desc">以 4px 为最小节奏，间距只从标尺中取值。紧凑后台的控件高度默认统一 32px；圆角随容器层级递增：控件 10px、卡片 18px、面板 22–28px、突出容器 34px。</p>
            </div>
          </div>
        </header>

        <div class="f-grid-2">
          <div class="f-panel">
            <div class="f-panel__title">间距标尺 <span>4pt 基准 · --s-*</span></div>
            <div class="space-panel">
              <div class="space-row"><span class="space-row__token">--s-1</span><span class="space-row__value">4px</span><span class="space-row__track"><span class="space-row__bar" style="--v:4"></span></span></div>
              <div class="space-row"><span class="space-row__token">--s-2</span><span class="space-row__value">8px</span><span class="space-row__track"><span class="space-row__bar" style="--v:8"></span></span></div>
              <div class="space-row"><span class="space-row__token">--s-3</span><span class="space-row__value">12px</span><span class="space-row__track"><span class="space-row__bar" style="--v:12"></span></span></div>
              <div class="space-row"><span class="space-row__token">--s-4</span><span class="space-row__value">16px</span><span class="space-row__track"><span class="space-row__bar" style="--v:16"></span></span></div>
              <div class="space-row"><span class="space-row__token">--s-5</span><span class="space-row__value">20px</span><span class="space-row__track"><span class="space-row__bar" style="--v:20"></span></span></div>
              <div class="space-row"><span class="space-row__token">--s-6</span><span class="space-row__value">24px</span><span class="space-row__track"><span class="space-row__bar" style="--v:24"></span></span></div>
              <div class="space-row"><span class="space-row__token">--s-8</span><span class="space-row__value">32px</span><span class="space-row__track"><span class="space-row__bar" style="--v:32"></span></span></div>
              <div class="space-row"><span class="space-row__token">--s-10</span><span class="space-row__value">40px</span><span class="space-row__track"><span class="space-row__bar" style="--v:40"></span></span></div>
              <div class="space-row"><span class="space-row__token">--s-12</span><span class="space-row__value">48px</span><span class="space-row__track"><span class="space-row__bar" style="--v:48"></span></span></div>
              <div class="space-row"><span class="space-row__token">--s-16</span><span class="space-row__value">64px</span><span class="space-row__track"><span class="space-row__bar" style="--v:64"></span></span></div>
            </div>
            <p class="f-note">区块间距 24–48px，卡片内边距 16–24px，表单字段间距 12–16px，图标与文案间距 6–8px。</p>
          </div>

          <div class="f-panel">
            <div class="f-panel__title">圆角阶梯 <span>--r-*</span></div>
            <div class="radius-grid">
              <div class="radius-item"><span class="radius-item__shape" style="--r:6px"></span><b>6px</b><span>--r-xs</span></div>
              <div class="radius-item"><span class="radius-item__shape" style="--r:9px"></span><b>9px</b><span>--r-sm</span></div>
              <div class="radius-item"><span class="radius-item__shape" style="--r:12px"></span><b>12px</b><span>辅助圆角 / --r-btn</span></div>
              <div class="radius-item"><span class="radius-item__shape" style="--r:14px"></span><b>14px</b><span>--r-md</span></div>
              <div class="radius-item"><span class="radius-item__shape" style="--r:18px"></span><b>18px</b><span>卡片</span></div>
              <div class="radius-item"><span class="radius-item__shape" style="--r:22px"></span><b>22px</b><span>面板</span></div>
              <div class="radius-item"><span class="radius-item__shape" style="--r:28px"></span><b>28px</b><span>大容器</span></div>
              <div class="radius-item"><span class="radius-item__shape" style="--r:999px"></span><b>999px</b><span>胶囊 / 圆形</span></div>
            </div>
            <div class="f-note">
              <div class="demo__row demo__row--gap-sm" style="margin-bottom:10px">
                <span class="badge" data-tone="brand"><span class="badge__dot"></span>徽章 999px</span>
                <span class="btn btn--outline btn--sm">按钮 10–14px</span>
                <span class="card card--tone" data-tone="brand" style="padding:6px 12px;border-radius:18px;font-size:12px;font-weight:650;color:var(--brand-deep)">卡片 18px</span>
              </div>
              控件高度统一使用 <code>--ctl-h-sm</code>（32px），对应圆角 <code>--ctl-radius-sm</code> 为 10px；中号 / 大号尺寸已移除，默认即统一尺寸。大圆角带来柔和亲近的性格，但同一层级内保持统一。
            </div>
          </div>
        </div>
      </section>

      <!-- ============================== 04 光影与渐变 ============================== -->
      <section class="f-section" id="elevation" aria-labelledby="elevation-title">
        <header class="f-head">
          <div class="f-head__main">
            <span class="f-no">04</span>
            <div>
              <h2 class="f-title" id="elevation-title">光影与渐变</h2>
              <p class="f-desc">阴影以低透明度深色呈现，保持通透；彩色光晕只跟随语义色出现。六种渐变配方覆盖表面、染色、高亮、极光与按钮。</p>
            </div>
          </div>
        </header>

        <div class="f-grid-2">
          <div class="f-panel f-panel--muted">
            <div class="f-panel__title">阴影层级与色光 <span>--shadow-* / --glow-*</span></div>
            <div class="shadow-list">
              <div class="shadow-row">
                <div class="shadow-row__box" style="--sh:var(--shadow-sm)"></div>
                <div class="shadow-row__meta"><b>Level 1 · 静止卡片</b><code>--shadow-sm · 0 1px 2px / 0 5px 14px</code></div>
              </div>
              <div class="shadow-row">
                <div class="shadow-row__box" style="--sh:var(--shadow-md)"></div>
                <div class="shadow-row__meta"><b>Level 2 · 悬停与浮起</b><code>--shadow-md · 0 2px 4px / 0 10px 28px</code></div>
              </div>
              <div class="shadow-row">
                <div class="shadow-row__box" style="--sh:var(--shadow-lg)"></div>
                <div class="shadow-row__meta"><b>Level 3 · 浮层与舞台</b><code>--shadow-lg · 0 6px 14px / 0 22px 54px</code></div>
              </div>
              <div class="shadow-row">
                <div class="shadow-row__box" style="--sh:var(--shadow-xl)"></div>
                <div class="shadow-row__meta"><b>Level 4 · 模态与主视觉</b><code>--shadow-xl · 0 14px 30px / 0 40px 92px</code></div>
              </div>
            </div>
            <div class="motion-tokens" style="margin-top:16px">
              <span class="code-inline">--glow-brand 0 8px 22px rgba(var(--primary-rgb), .26)</span>
              <span class="code-inline">--glow-brand-sm 0 4px 12px rgba(var(--primary-rgb), .22)</span>
              <span class="code-inline">--focus-ring 0 0 0 3px rgba(var(--primary-rgb), .30)</span>
            </div>
            <p class="f-note">阴影不叠加任何内高光线；柔光描边与同色光晕负责层次，主按钮与选中的开关叠加 --glow-brand，让“发光”成为可交互的提示。</p>
          </div>

          <div class="f-panel">
            <div class="f-panel__title">渐变配方 <span>--grad-*</span></div>
            <div class="gradient-grid">
              <div class="gradient-item">
                <div class="gradient-item__visual" data-tone="brand" style="--bg:var(--grad-tone)"><span>155°</span></div>
                <div class="gradient-item__meta"><div><b>柔光卡片</b><code>--grad-tone</code></div><button class="copy-btn" type="button" data-copy="var(--grad-tone)" aria-label="复制 --grad-tone"><svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg><span class="js-copy-label">复制</span></button></div>
              </div>
              <div class="gradient-item">
                <div class="gradient-item__visual" data-tone="gold" style="--bg:var(--grad-warm)"><span>155°</span></div>
                <div class="gradient-item__meta"><div><b>鎏金高亮</b><code>--grad-warm</code></div><button class="copy-btn" type="button" data-copy="var(--grad-warm)" aria-label="复制 --grad-warm"><svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg><span class="js-copy-label">复制</span></button></div>
              </div>
              <div class="gradient-item">
                <div class="gradient-item__visual" style="--bg:var(--grad-brand)"><span>135°</span></div>
                <div class="gradient-item__meta"><div><b>品牌主渐变</b><code>--grad-brand</code></div><button class="copy-btn" type="button" data-copy="var(--grad-brand)" aria-label="复制 --grad-brand"><svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg><span class="js-copy-label">复制</span></button></div>
              </div>
              <div class="gradient-item">
                <div class="gradient-item__visual" style="--bg:var(--grad-aurora)"><span>Aurora</span></div>
                <div class="gradient-item__meta"><div><b>极光画布</b><code>--grad-aurora</code></div><button class="copy-btn" type="button" data-copy="var(--grad-aurora)" aria-label="复制 --grad-aurora"><svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg><span class="js-copy-label">复制</span></button></div>
              </div>
              <div class="gradient-item">
                <div class="gradient-item__visual" style="--bg:var(--grad-paper)"><span>168°</span></div>
                <div class="gradient-item__meta"><div><b>纸白表面</b><code>--grad-paper</code></div><button class="copy-btn" type="button" data-copy="var(--grad-paper)" aria-label="复制 --grad-paper"><svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg><span class="js-copy-label">复制</span></button></div>
              </div>
              <div class="gradient-item">
                <div class="gradient-item__visual" style="--bg:var(--grad-gold)"><span>135°</span></div>
                <div class="gradient-item__meta"><div><b>鎏金按钮</b><code>--grad-gold</code></div><button class="copy-btn" type="button" data-copy="var(--grad-gold)" aria-label="复制 --grad-gold"><svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg><span class="js-copy-label">复制</span></button></div>
              </div>
            </div>
            <p class="f-note">渐变色标控制在 2–3 个以内；柔光底的最浅处回到当前主题的表面色（浅色为白、深色为深表面），让文字在任何一档色调下都保持清晰。</p>
          </div>
        </div>
      </section>

      <!-- ============================== 05 动效 ============================== -->
      <section class="f-section" id="motion" aria-labelledby="motion-title">
        <header class="f-head">
          <div class="f-head__main">
            <span class="f-no">05</span>
            <div>
              <h2 class="f-title" id="motion-title">动效节奏</h2>
              <p class="f-desc">动效只解释状态变化：小元素快、大容器慢。统一使用缓出曲线，避免线性机械感；系统开启“减少动态效果”时全部降级。</p>
            </div>
          </div>
        </header>

        <div class="f-panel f-panel--tint">
          <div class="f-panel__title">
            时长阶梯与缓动
            <button class="btn btn--outline btn--sm" type="button" data-motion-play>
              <svg class="icon" aria-hidden="true"><use href="#i-play"></use></svg>播放动效
            </button>
          </div>
          <div class="motion-panel" data-motion-demo>
            <div class="motion-row">
              <div class="motion-row__meta"><b>快速 · 140ms</b><code>--dur-fast · hover / 按压 / 勾选</code></div>
              <div class="motion-track"><span class="motion-ball" style="--dur-demo:140ms;--ease-demo:var(--ease-out)"></span></div>
            </div>
            <div class="motion-row">
              <div class="motion-row__meta"><b>标准 · 220ms</b><code>--dur · 展开 / 切换 / 小浮层</code></div>
              <div class="motion-track"><span class="motion-ball" style="--dur-demo:220ms;--ease-demo:var(--ease-out)"></span></div>
            </div>
            <div class="motion-row">
              <div class="motion-row__meta"><b>缓出 · 380ms</b><code>--dur-slow · 入场 / 抽屉 / 大位移</code></div>
              <div class="motion-track"><span class="motion-ball" style="--dur-demo:380ms;--ease-demo:var(--ease-out)"></span></div>
            </div>
          </div>
          <div class="motion-tokens">
            <span class="code-inline">--ease-out cubic-bezier(.22, 1, .36, 1)</span>
            <span class="code-inline">--ease-in-out cubic-bezier(.65, 0, .35, 1)</span>
            <span class="code-inline">--ease-spring cubic-bezier(.34, 1.56, .64, 1)</span>
            <span class="code-inline">--dur-fast 140ms</span>
            <span class="code-inline">--dur 220ms</span>
            <span class="code-inline">--dur-slow 380ms</span>
          </div>
        </div>
      </section>

      <!-- ============================== 06 图标 ============================== -->
      <section class="f-section" id="icons" aria-labelledby="icons-title">
        <header class="f-head">
          <div class="f-head__main">
            <span class="f-no">06</span>
            <div>
              <h2 class="f-title" id="icons-title">图标系统</h2>
              <p class="f-desc">统一 24 × 24 网格、1.8px 描边、圆角端点与线性风格。图标继承文字颜色，在柔光底座中自动获得语义色。</p>
            </div>
          </div>
        </header>

        <div class="f-panel">
          <div class="f-panel__title">内置图标集 <span>点击任意图标复制名称</span></div>
          <div class="icon-gallery" data-icon-gallery>
            <button
              v-for="name in iconNames"
              :key="name"
              type="button"
              class="icon-cell"
              :data-copy="name"
              :title="`点击复制图标名：${name}`"
              :aria-label="`复制图标名 ${name}`"
            >
              <LumaIcon :name="name" />
              <span>{{ name }}</span>
            </button>
          </div>
          <p class="f-note">使用方式：<code>&lt;svg class="icon"&gt;&lt;use href="#i-search"&gt;&lt;/use&gt;&lt;/svg&gt;</code>。图标默认继承字号（1em），按钮内默认为 15px，表格与辅助文案内为 14px 左右。</p>
        </div>
      </section>

      <!-- ============================== 07 无障碍 ============================== -->
      <section class="f-section" id="accessibility" aria-labelledby="a11y-title">
        <header class="f-head">
          <div class="f-head__main">
            <span class="f-no">07</span>
            <div>
              <h2 class="f-title" id="a11y-title">无障碍底线</h2>
              <p class="f-desc">柔和的色彩不能以牺牲可读性为代价。正文对比度、焦点可见性、点击目标与动态偏好，是这个体系的硬性约束。</p>
            </div>
          </div>
        </header>

        <div class="a11y-grid">
          <article class="a11y-card">
            <div class="a11y-card__head">
              <span class="icon-tile" data-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-eye"></use></svg></span>
              <h3>对比度 · WCAG AA</h3>
            </div>
            <p>主文本 16.46:1，次级 6.19:1，三级 4.54:1。浅色文字只用于禁用与占位，不承载关键信息。</p>
            <div class="contrast-list">
              <div class="contrast-row"><span class="contrast-swatch" style="background:#fff;color:#1D1D33">Aa</span><span>主文本 --ink-900</span><b>16.46:1</b></div>
              <div class="contrast-row"><span class="contrast-swatch" style="background:#fff;color:#5F5F78">Aa</span><span>次级文本 --ink-600</span><b>6.19:1</b></div>
              <div class="contrast-row"><span class="contrast-swatch" style="background:#fff;color:#74748D">Aa</span><span>三级文本 --ink-500</span><b>4.54:1</b></div>
              <div class="contrast-row"><span class="contrast-swatch" style="background:var(--brand-soft);color:var(--brand-deep)">Aa</span><span>主色深色 --brand-deep</span><b data-brand-contrast>{{ contrast }}</b></div>
              <div class="contrast-row"><span class="contrast-swatch" style="background:#FDF7EC;color:#9C5B16">Aa</span><span>高亮深金 --gold-deep</span><b>5.02:1</b></div>
            </div>
          </article>

          <article class="a11y-card">
            <div class="a11y-card__head">
              <span class="icon-tile" data-tone="blue"><svg class="icon" aria-hidden="true"><use href="#i-mouse-pointer"></use></svg></span>
              <h3>焦点可见与键盘可达</h3>
            </div>
            <p>所有可交互元素保留 3px 柔光焦点环，Tab 顺序与视觉顺序一致；下拉、弹窗与抽屉均支持 Escape 关闭。</p>
            <div class="focus-demo">
              <button class="btn btn--primary btn--sm fake-focus" type="button">主按钮 · 焦点态</button>
              <button class="btn btn--outline btn--sm fake-focus" type="button">描边按钮</button>
              <input class="input fake-focus" style="width:130px;height:32px;font-size:12.5px" value="输入框焦点" aria-label="输入框焦点示例">
            </div>
            <ul class="a11y-rules">
              <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>焦点环颜色 --focus-ring：rgba(var(--primary-rgb), .30)</li>
              <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>禁用元素不参与 Tab 顺序，且不只靠颜色区分</li>
              <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>弹窗打开后焦点移入，关闭后返回触发按钮</li>
            </ul>
          </article>

          <article class="a11y-card">
            <div class="a11y-card__head">
              <span class="icon-tile" data-tone="green"><svg class="icon" aria-hidden="true"><use href="#i-target"></use></svg></span>
              <h3>触控目标与减少动效</h3>
            </div>
            <p>桌面端控件高度 32–46px，移动端主要点击目标不小于 44 × 44px；系统偏好减少动效时自动降级。</p>
            <div class="target-demo">
              <div class="target-demo__item">
                <span class="target-demo__box" style="width:56px;height:56px">44+</span>
                <span>推荐触控目标</span>
              </div>
              <div class="target-demo__item">
                <span class="target-demo__box" style="width:40px;height:40px">40</span>
                <span>桌面标准控件</span>
              </div>
              <div class="target-demo__item">
                <span class="target-demo__box" style="width:32px;height:32px">32</span>
                <span>紧凑工具</span>
              </div>
            </div>
            <ul class="a11y-rules">
              <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>正文最小 14px，辅助信息不小于 11.5px</li>
              <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>状态同时使用文案 / 图标 / 颜色三重编码</li>
              <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>@media (prefers-reduced-motion: reduce) 已全局生效</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
    </main>

    <footer class="site-footer">

    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <span class="brand-mark brand-mark--sm" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
        </span>
        <span>Luma Design System · 柔光渐层</span>
      </div>
      <nav class="site-footer__links" aria-label="页脚导航">
        <a href="/">总览</a>
        <a href="/components">组件库</a>
        <a href="/layouts">页面布局</a>
      </nav>
      <span>© <span data-year>2026</span> Luma · Vue 3 + Vite + TypeScript 构建</span>
    </div>
    </footer>
  </div>
</template>
