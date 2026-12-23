<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { PRIMARY_SCHEMES, useTheme } from "@/composables/theme";
import { setupCountUpsIn } from "@/utils/count";

const { state } = useTheme();
const currentScheme = computed(() => PRIMARY_SCHEMES.find((item) => item.key === state.primary) ?? PRIMARY_SCHEMES[0]);
const root = ref<HTMLElement | null>(null);

onMounted(() => {
  setupCountUpsIn(root.value, [".hcard__value", ".mini-metric b"]);
});
</script>

<template>
  <div ref="root">
    <main class="site" id="main">


    <!-- ============================== HERO ============================== -->
    <section class="page home-hero" aria-labelledby="hero-title">
      <div class="home-hero__copy">
        <span class="eyebrow">Luma Design System · 柔光渐层</span>
        <h1 class="hero__title" id="hero-title">
          <span class="hero__line">把一束柔光，</span>
          <span class="hero__line text-gradient">织进每一寸界面。</span>
        </h1>
        <p class="hero__lead">「柔光渐层」从大屏 KPI 卡片出发，长成一套可落地的界面语言：克制的留白、有语义的色彩、细腻的渐变，以及恰到好处的光晕。</p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="/components">
            探索组件库
            <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg>
          </a>
          <a class="btn btn--outline" href="/layouts">
            <svg class="icon" aria-hidden="true"><use href="#i-layout"></use></svg>查看页面布局
          </a>
        </div>
        <div class="hero__stats">
          <div class="hero__stat"><b>6</b><span>套主色方案</span></div>
          <div class="hero__stat"><b>2</b><span>种明暗主题</span></div>
          <div class="hero__stat"><b>70+</b><span>组件示例</span></div>
          <div class="hero__stat"><b>6</b><span>页面布局</span></div>
        </div>
      </div>

      <div class="hero__stage" role="img" aria-label="柔光渐层风格组件预览：投产 ROI 卡片、整体成交金额卡片、成交趋势图和快捷操作卡片">
        <div class="stage__grid"></div>
        <div class="stage__orb stage__orb--a"></div>
        <div class="stage__orb stage__orb--b"></div>
        <div class="stage__ring"></div>

        <span class="stage-chip"><i></i>柔光系统 · 实时预览</span>
        <svg class="stage-spark icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-sparkles"></use></svg>

        <!-- 投产 ROI -->
        <div class="hcard hcard--hl stage-card--roi" data-tone="gold">
          <div class="hcard__top">
            <span class="hcard__label">投产 ROI</span>
            <span class="hcard__icon"><svg class="icon" aria-hidden="true"><use href="#i-target"></use></svg></span>
          </div>
          <div class="hcard__value">4.08</div>
          <div class="hcard__note">整体成交 ÷ 整体消耗 · 不扣退款</div>
          <div class="hcard__foot">
            <span class="stage-mini-delta">
              <svg class="icon" aria-hidden="true"><use href="#i-trending-up"></use></svg>高于均值 12%
            </span>
            <span class="hcard__note" style="margin-top:0">重点指标</span>
          </div>
        </div>

        <!-- 整体成交金额 -->
        <div class="hcard stage-card--deal" data-tone="blue">
          <div class="hcard__top">
            <span class="hcard__label">整体成交金额</span>
            <span class="hcard__icon"><svg class="icon" aria-hidden="true"><use href="#i-trending-up"></use></svg></span>
          </div>
          <div class="hcard__value">¥7,948.80</div>
          <div class="hcard__foot">
            <span class="hcard__note" style="margin-top:0">Top 10 贡献 63.00%</span>
            <span class="stage-mini-delta"><svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>12.4%</span>
          </div>
        </div>

        <!-- 24h 退款率 -->
        <div class="hcard stage-card--refund" data-tone="red">
          <div class="hcard__top">
            <span class="hcard__label">24h 退款率</span>
            <span class="hcard__icon"><svg class="icon" aria-hidden="true"><use href="#i-refresh"></use></svg></span>
          </div>
          <div class="hcard__value">3.60%</div>
          <div class="hcard__note">24h 净成交 ¥7,662.33</div>
        </div>

        <!-- 趋势图 -->
        <div class="hcard hcard--chart stage-card--chart">
          <div class="hcard__top">
            <span class="hcard__label">成交与消耗趋势</span>
            <span class="hcard__legend"><i></i>近 7 天</span>
          </div>
          <svg class="stage-sparkline" viewBox="0 0 260 82" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" class="svg-stop-a" stop-opacity=".30"></stop>
                <stop offset="100%" class="svg-stop-a" stop-opacity="0"></stop>
              </linearGradient>
              <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" class="svg-stop-a"></stop>
                <stop offset="100%" class="svg-stop-spark"></stop>
              </linearGradient>
            </defs>
            <path class="svg-grid" d="M0 16H260M0 42H260M0 68H260" stroke-width="1" stroke-dasharray="2 4" fill="none"></path>
            <path d="M0 64 C22 60 34 48 58 49 C82 50 92 37 116 39 C140 41 152 26 178 28 C204 30 224 14 260 11 L260 82 L0 82 Z" fill="url(#heroArea)"></path>
            <path class="svg-alt" d="M0 72 C30 70 44 64 70 65 C100 66 118 58 144 60 C170 62 204 52 260 50" fill="none" stroke-width="2" stroke-dasharray="4 5" stroke-linecap="round" opacity=".55"></path>
            <path d="M0 64 C22 60 34 48 58 49 C82 50 92 37 116 39 C140 41 152 26 178 28 C204 30 224 14 260 11" fill="none" stroke="url(#heroLine)" stroke-width="2.6" stroke-linecap="round"></path>
            <circle class="svg-point" cx="260" cy="11" r="4.5" stroke-width="2.5"></circle>
          </svg>
        </div>

        <!-- 快捷操作 -->
        <div class="hcard hcard--control stage-card--control">
          <div class="hcard__top">
            <span class="hcard__label">快捷操作</span>
            <span class="hcard__icon" data-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-zap"></use></svg></span>
          </div>
          <button class="btn btn--outline btn--sm stage-control-btn" type="button" data-toast-title="计划已排入队列" data-toast-message="今日 84 条发布计划将按节奏自动同步。" data-toast-tone="brand">
            <svg class="icon" aria-hidden="true"><use href="#i-send"></use></svg>发布今日计划
          </button>
          <div class="stage-control-row">
            <span>自动同步数据</span>
            <label class="switch switch--sm" aria-label="自动同步数据">
              <input class="switch__input" type="checkbox" checked>
              <span class="switch__track"></span>
            </label>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================== 原则 ============================== -->
    <section class="page section" id="principles" aria-labelledby="principles-title">
      <header class="section-head">
        <div class="section-head__copy">
          <span class="section-kicker">01 / 设计原则</span>
          <h2 class="section-title" id="principles-title">柔和，不等于模糊。</h2>
          <p class="section-desc">四条原则决定每一次取舍：光只用来组织层次，不用来制造噪音。</p>
        </div>
      </header>
      <div class="principles">
        <article class="principle" data-tone="brand">
          <div class="principle__head">
            <span class="icon-tile"><svg class="icon" aria-hidden="true"><use href="#i-sun"></use></svg></span>
            <span class="principle__no">01</span>
          </div>
          <h3>光有层次</h3>
          <p>用 155° 低饱和渐变铺出远近，让卡片不靠粗描边，也能被一眼分辨。</p>
        </article>
        <article class="principle" data-tone="blue">
          <div class="principle__head">
            <span class="icon-tile"><svg class="icon" aria-hidden="true"><use href="#i-palette"></use></svg></span>
            <span class="principle__no">02</span>
          </div>
          <h3>色有语义</h3>
          <p>六种色相各司其职：主色负责主操作、玫红示风险、鎏金点亮重点指标。</p>
        </article>
        <article class="principle" data-tone="green">
          <div class="principle__head">
            <span class="icon-tile"><svg class="icon" aria-hidden="true"><use href="#i-ruler"></use></svg></span>
            <span class="principle__no">03</span>
          </div>
          <h3>留白承托</h3>
          <p>4pt 栅格与 8px 节奏，让信息之间始终保留可以呼吸的间距。</p>
        </article>
        <article class="principle" data-tone="pink">
          <div class="principle__head">
            <span class="icon-tile"><svg class="icon" aria-hidden="true"><use href="#i-mouse-pointer"></use></svg></span>
            <span class="principle__no">04</span>
          </div>
          <h3>触感细腻</h3>
          <p>1px 柔光描边、同色光晕与 220ms 缓出曲线，构成恰到好处的反馈。</p>
        </article>
      </div>
    </section>

    <!-- ============================== 色彩基因 ============================== -->
    <section class="page section" id="palette" aria-labelledby="palette-title">
      <header class="section-head">
        <div class="section-head__copy">
          <span class="section-kicker">02 / 色彩基因</span>
          <h2 class="section-title" id="palette-title">六种色相，六种明确语气。</h2>
          <p class="section-desc">每一组颜色都有固定角色，并配套柔光底、高光边与深色文字。点击任意色卡可复制主色值。</p>
        </div>
        <a class="btn btn--outline btn--sm" href="/foundations#color">
          查看完整色阶
          <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg>
        </a>
      </header>
      <div class="tone-showcase">
        <button class="tone-card" type="button" data-tone="brand" :data-copy="currentScheme.hex" data-primary-card :aria-label="`复制${currentScheme.name}色值 ${currentScheme.hex}`">
          <span class="tone-card__chip"><svg class="icon" aria-hidden="true"><use href="#i-sparkles"></use></svg></span>
          <span class="tone-card__body">
            <span>
              <span class="tone-card__name" data-primary-card-name>{{ currentScheme.name }} · 主色</span>
              <span class="tone-card__role">主操作 / 选中 / 识别</span>
            </span>
            <span class="tone-card__hex"><span data-primary-card-hex>{{ currentScheme.hex }}</span><svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg></span>
          </span>
        </button>
        <button class="tone-card" type="button" data-tone="blue" data-copy="#5568DF" aria-label="复制信息蓝色值 #5568DF">
          <span class="tone-card__chip"><svg class="icon" aria-hidden="true"><use href="#i-chart"></use></svg></span>
          <span class="tone-card__body">
            <span>
              <span class="tone-card__name">蓝 · 信息</span>
              <span class="tone-card__role">数据 / 链接 / 提示</span>
            </span>
            <span class="tone-card__hex">#5568DF<svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg></span>
          </span>
        </button>
        <button class="tone-card" type="button" data-tone="green" data-copy="#1F8A68" aria-label="复制成功青色值 #1F8A68">
          <span class="tone-card__chip"><svg class="icon" aria-hidden="true"><use href="#i-check-circle"></use></svg></span>
          <span class="tone-card__body">
            <span>
              <span class="tone-card__name">青 · 成功</span>
              <span class="tone-card__role">完成 / 健康 / 增长</span>
            </span>
            <span class="tone-card__hex">#1F8A68<svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg></span>
          </span>
        </button>
        <button class="tone-card" type="button" data-tone="gold" data-copy="#C47A27" aria-label="复制高亮金色值 #C47A27">
          <span class="tone-card__chip"><svg class="icon" aria-hidden="true"><use href="#i-target"></use></svg></span>
          <span class="tone-card__body">
            <span>
              <span class="tone-card__name">金 · 高亮</span>
              <span class="tone-card__role">提醒 / 重点 / 鎏金</span>
            </span>
            <span class="tone-card__hex">#C47A27<svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg></span>
          </span>
        </button>
        <button class="tone-card" type="button" data-tone="red" data-copy="#D4536E" aria-label="复制危险玫红色值 #D4536E">
          <span class="tone-card__chip"><svg class="icon" aria-hidden="true"><use href="#i-alert-triangle"></use></svg></span>
          <span class="tone-card__body">
            <span>
              <span class="tone-card__name">玫 · 危险</span>
              <span class="tone-card__role">错误 / 退款 / 风险</span>
            </span>
            <span class="tone-card__hex">#D4536E<svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg></span>
          </span>
        </button>
        <button class="tone-card" type="button" data-tone="pink" data-copy="#C65F9A" aria-label="复制特殊粉色值 #C65F9A">
          <span class="tone-card__chip"><svg class="icon" aria-hidden="true"><use href="#i-rocket"></use></svg></span>
          <span class="tone-card__body">
            <span>
              <span class="tone-card__name">粉 · 特殊</span>
              <span class="tone-card__role">活动 / 创意 / 强调</span>
            </span>
            <span class="tone-card__hex">#C65F9A<svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg></span>
          </span>
        </button>
      </div>
    </section>

    <!-- ============================== 柔光解剖 ============================== -->
    <section class="page section" id="anatomy" aria-labelledby="anatomy-title">
      <header class="section-head">
        <div class="section-head__copy">
          <span class="section-kicker">03 / 柔光解剖</span>
          <h2 class="section-title" id="anatomy-title">一张卡片的四层光。</h2>
          <p class="section-desc">「柔光渐层」不是简单加一层渐变。染色、描边、表面基底与徽章，每一层都在承担信息层级。</p>
        </div>
      </header>
      <div class="anatomy-panel">
        <div class="anatomy__visual">
          <div class="anatomy__card" data-tone="gold">
            <div class="anatomy__card-top">
              <span>投产 ROI</span>
              <span class="icon-tile"><svg class="icon" aria-hidden="true"><use href="#i-target"></use></svg></span>
            </div>
            <div class="anatomy__value">4.08</div>
            <div class="anatomy__note">整体成交 ÷ 整体消耗 · 不扣退款</div>
            <span class="pin pin--1" aria-hidden="true">1</span>
            <span class="pin pin--2" aria-hidden="true">2</span>
            <span class="pin pin--3" aria-hidden="true">3</span>
            <span class="pin pin--4" aria-hidden="true">4</span>
          </div>
        </div>
        <div class="anatomy__list">
          <div class="anatomy__item">
            <span class="anatomy__num">01</span>
            <div>
              <h4>柔光染色 · 155° 递进底</h4>
              <p><code>linear-gradient(155deg, soft 0%, soft-2 46%, surface 100%)</code><br>从左上角注入一层低饱和色光，向右下逐渐回到当前主题的表面色。</p>
            </div>
          </div>
          <div class="anatomy__item">
            <span class="anatomy__num">02</span>
            <div>
              <h4>同色描边 · 柔光边界</h4>
              <p>1px 同色系描边与柔和投影勾勒边缘，不再使用白色内高光线，让卡片像被柔光照亮，而不是被线框住。</p>
            </div>
          </div>
          <div class="anatomy__item">
            <span class="anatomy__num">03</span>
            <div>
              <h4>表面基底 · 信息分层</h4>
              <p>无论浅色纸白还是深色墨面，标签用次级墨色、数值用 --ink-900、注释用三级墨色。即使去掉颜色，层级依然清晰。</p>
            </div>
          </div>
          <div class="anatomy__item">
            <span class="anatomy__num">04</span>
            <div>
              <h4>徽章与鎏金高亮</h4>
              <p>图标徽章取同色柔光底；重点卡片切换暖金渐层 <code>--grad-warm</code> 与加深描边，一眼锁定核心指标。</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================== 开始探索 ============================== -->
    <section class="page section" id="explore" aria-labelledby="explore-title">
      <header class="section-head">
        <div class="section-head__copy">
          <span class="section-kicker">04 / 开始探索</span>
          <h2 class="section-title" id="explore-title">从 Token 到页面，一套语言走到底。</h2>
          <p class="section-desc">全部使用原生 HTML、CSS 与 JavaScript 编写，无构建依赖，双击即可打开。</p>
        </div>
      </header>
      <div class="explore-grid">
        <a class="explore-card" href="/foundations" data-tone="brand">
          <div class="explore-card__preview" aria-hidden="true">
            <div class="mini-type">
              <b>Aa</b>
              <span class="mini-type__col"><i></i><i></i><i></i><i></i></span>
            </div>
          </div>
          <div class="explore-card__body">
            <div>
              <span class="explore-card__eyebrow">01 · Foundations</span>
              <h3>设计基础</h3>
              <p>色彩、渐变、字体、间距、光影、动效与无障碍规范，一次讲清。</p>
            </div>
            <span class="explore-card__arrow"><svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg></span>
          </div>
        </a>
        <a class="explore-card" href="/components" data-tone="blue">
          <div class="explore-card__preview" aria-hidden="true">
            <div class="mini-controls">
              <div class="mini-controls__row">
                <span class="mini-input"><svg class="icon"><use href="#i-search"></use></svg>搜索组件…</span>
              </div>
              <div class="mini-controls__row">
                <span class="btn btn--primary btn--sm">主按钮</span>
                <span class="btn btn--ghost btn--sm">幽灵</span>
                <span class="btn btn--outline btn--sm">描边</span>
              </div>
              <div class="mini-controls__row" style="justify-content:space-between">
                <span class="mini-input" style="flex:1"><svg class="icon"><use href="#i-sliders"></use></svg>自动同步</span>
                <span class="mini-toggle"></span>
              </div>
              <div class="mini-swatches">
                <i style="--sw:var(--primary-500)"></i><i style="--sw:var(--blue)"></i><i style="--sw:var(--green)"></i><i style="--sw:var(--gold)"></i><i style="--sw:var(--red)"></i><i style="--sw:var(--pink)"></i>
              </div>
            </div>
          </div>
          <div class="explore-card__body">
            <div>
              <span class="explore-card__eyebrow">02 · Components</span>
              <h3>组件库</h3>
              <p>70+ 常见组件与可交互示例，从按钮、表格到弹窗与抽屉全部就位。</p>
            </div>
            <span class="explore-card__arrow"><svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg></span>
          </div>
        </a>
        <a class="explore-card" href="/layouts" data-tone="pink">
          <div class="explore-card__preview" aria-hidden="true">
            <div class="mini-window">
              <div class="mini-window__side"><i></i><i></i><i></i><i></i><i></i></div>
              <div class="mini-window__main">
                <div class="mini-window__kpis">
                  <i data-tone="brand"></i><i data-tone="blue"></i><i data-tone="gold"></i>
                </div>
                <div class="mini-window__chart"></div>
              </div>
            </div>
          </div>
          <div class="explore-card__body">
            <div>
              <span class="explore-card__eyebrow">03 · Layouts</span>
              <h3>页面布局</h3>
              <p>4 套真实页面模板：运营控制台、项目详情、账号安全与账单套餐。</p>
            </div>
            <span class="explore-card__arrow"><svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg></span>
          </div>
        </a>
      </div>
    </section>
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
        <a href="/foundations">设计基础</a>
        <a href="/components">组件库</a>
        <a href="/layouts">页面布局</a>
        <a href="/foundations#accessibility">无障碍</a>
      </nav>
      <span>© <span data-year>2026</span> Luma · Vue 3 + Vite + TypeScript 构建</span>
    </div>
    </footer>
  </div>
</template>
