<script setup lang="ts">
import { ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaTableActions from "@/components/ui/LumaTableActions.vue";
import LumaTableActionButton from "@/components/ui/LumaTableActionButton.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import LumaSegmented from "@/components/ui/LumaSegmented.vue";
import LumaDateRange from "@/components/form/LumaDateRange.vue";
import LumaKpiCard from "@/components/data/LumaKpiCard.vue";
import LumaKpiExt from "@/components/data/LumaKpiExt.vue";
import LumaProgress from "@/components/feedback/LumaProgress.vue";
import LumaDataTable, { type DataColumn, type DataRow } from "@/components/data/LumaDataTable.vue";
import { showToast } from "@/composables/toast";
import LumaCard from "@/components/ui/LumaCard.vue";
import LumaTableCard from "@/components/ui/LumaTableCard.vue";
import LumaTag from "@/components/ui/LumaTag.vue";

const dateRange = ref({ start: "2025-05-18", end: "2025-05-24" });
const granularity = ref("day");
const dimension = ref("channel");
const granularityOptions = [
  { value: "day", label: "按日" },
  { value: "week", label: "按周" },
  { value: "month", label: "按月" }
];
const kpis = [
  { tone: "brand", label: "整体消耗", value: "¥18,640.20", note: "素材交易明细合计", icon: "card", delta: "4.2% 较上期", deltaIcon: "arrow-down-right", deltaTone: "green" },
  { tone: "blue", label: "整体成交金额", value: "¥76,428.50", note: "Top 10 素材贡献 63.00%", icon: "trending-up", delta: "12.4% 较上期", deltaIcon: "arrow-up-right", deltaTone: "green" },
  { tone: "gold", label: "投产 ROI", value: "4.10", note: "整体成交 ÷ 整体消耗 · 不扣退款", icon: "target", delta: "高于均值 12%", deltaIcon: "sparkles", deltaTone: "gold", highlight: true },
  { tone: "green", label: "净成交金额", value: "¥74,211.30", note: "退款 ¥2,217.20（2.90%）", icon: "wallet", delta: "9.8% 较上期", deltaIcon: "arrow-up-right", deltaTone: "green" }
];
const campaigns: DataRow[] = [
  { id: "c1", name: "夏日气泡水 · 15s 种草", channel: "抖音", cost: "¥6,420", roi: "4.82", progress: 92, tone: "brand" },
  { id: "c2", name: "通勤包里有什么 · 开箱", channel: "小红书", cost: "¥4,180", roi: "4.15", progress: 78, tone: "blue" },
  { id: "c3", name: "早八人的早餐 · 场景", channel: "视频号", cost: "¥3,260", roi: "3.76", progress: 64, tone: "gold" },
  { id: "c4", name: "周末露营清单 · 合集", channel: "小红书", cost: "¥2,910", roi: "3.42", progress: 52, tone: "pink" },
  { id: "c5", name: "办公室咖啡角 vlog", channel: "抖音", cost: "¥2,440", roi: "4.46", progress: 44, tone: "green" }
];
const campaignColumns: DataColumn[] = [
  { key: "name", label: "素材 / 计划", sortable: true },
  { key: "channel", label: "渠道", width: "96px", sortable: true },
  { key: "cost", label: "消耗", align: "right", width: "104px", sortable: true },
  { key: "roi", label: "ROI", align: "right", width: "80px", sortable: true },
  { key: "progress", label: "预算使用", width: "26%", sortable: true },
  { key: "action", label: "操作", align: "right", width: "68px" }
];
const channels = [
  { name: "抖音", value: 46, amount: "¥35,156.45", color: "var(--brand)" },
  { name: "小红书", value: 31, amount: "¥23,684.13", color: "var(--blue)" },
  { name: "视频号", value: 23, amount: "¥17,587.92", color: "var(--pink)" }
];
function exportReport() { showToast({ title: "报表导出中", message: "正在生成 PDF 周报，完成后会自动下载。", tone: "green" }); }
</script>

<template>
  <div class="tpl-page">
    <header class="tpl-head">
      <div>
        <span class="eyebrow">Analytics · 数据报表</span>
        <h1>投放分析</h1>
        <p>日期范围、粒度切换、核心指标、趋势图、渠道构成与素材排行一体的分析报表页。</p>
      </div>
      <div class="tpl-head__actions">
        <LumaButton variant="outline" icon="download" @click="exportReport">导出报表</LumaButton>
        <LumaButton variant="outline" icon="refresh" data-toast-title="数据已同步" data-toast-message="报表数据已更新至最新。" data-toast-tone="green">刷新</LumaButton>
      </div>
    </header>

    <LumaCard variant="default" padding="none" class="tpl-analytics-filter luma-filter-bar">
      <div class="luma-filter-bar__fields tpl-analytics-filter__group">
        <div class="field luma-filter-bar__field luma-filter-bar__field--date"><span class="field__label">统计周期</span><LumaDateRange v-model="dateRange" aria-label="统计周期" /></div>
        <div class="field luma-filter-bar__field tpl-analytics-filter__field--segmented"><span class="field__label">统计粒度</span><LumaSegmented v-model="granularity" :options="granularityOptions" aria-label="统计粒度" /></div>
      </div>
      <div class="luma-filter-bar__spacer"></div>
      <div class="tpl-analytics-filter__meta">
        <LumaBadge tone="green" dot>数据更新于 2 分钟前</LumaBadge>
        <span class="demo__note">对比周期：上一周期（近 7 天）</span>
      </div>
    </LumaCard>

    <div class="tpl-kpi-grid">
      <LumaKpiCard v-for="item in kpis" :key="item.label" v-bind="item" />
    </div>

    <div class="tpl-analytics-grid">
      <LumaCard variant="default" padding="none" class="dash-panel">
        <div class="card__head">
          <div>
            <div class="card__title"><LumaIcon name="chart" />成交与消耗趋势</div>
            <p class="card__desc">近 7 天 · 单位：元 · {{ granularity === "day" ? "按日" : granularity === "week" ? "按周" : "按月" }}</p>
          </div>
          <div class="chart-legend" aria-hidden="true"><span><i></i>成交</span><span><i class="is-alt"></i>消耗</span><span><i class="is-dash"></i>目标</span></div>
        </div>
        <div class="dash-chart-wrap">
          <svg class="dash-chart" viewBox="0 0 560 164" preserveAspectRatio="none" role="img" aria-label="近 7 天成交金额稳步上升，消耗保持平稳">
            <defs>
              <linearGradient id="tplArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" class="svg-stop-a" stop-opacity=".28"></stop><stop offset="100%" class="svg-stop-a" stop-opacity="0"></stop></linearGradient>
              <linearGradient id="tplLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" class="svg-stop-a"></stop><stop offset="100%" class="svg-stop-spark"></stop></linearGradient>
            </defs>
            <path class="svg-grid" d="M0 16H560M0 54H560M0 92H560M0 130H560" stroke-width="1" stroke-dasharray="2 4" fill="none"></path>
            <path class="svg-target" d="M0 48H560" stroke-width="1.6" stroke-dasharray="5 6" stroke-linecap="round" opacity=".7" fill="none"></path>
            <path d="M0 118 C26 114 54 98 93 100 C132 102 154 80 187 82 C220 84 248 68 280 62 C312 56 342 60 373 50 C404 40 438 46 467 38 C496 30 528 34 560 28 L560 164 L0 164 Z" fill="url(#tplArea)"></path>
            <path class="svg-alt" d="M0 138 C30 136 58 132 93 134 C132 136 160 126 187 128 C220 130 250 122 280 124 C312 126 344 118 373 120 C404 122 436 114 467 116 C498 118 528 110 560 108" fill="none" stroke-width="2.2" stroke-linecap="round" opacity=".68"></path>
            <path d="M0 118 C26 114 54 98 93 100 C132 102 154 80 187 82 C220 84 248 68 280 62 C312 56 342 60 373 50 C404 40 438 46 467 38 C496 30 528 34 560 28" fill="none" stroke="url(#tplLine)" stroke-width="3" stroke-linecap="round"></path>
            <circle class="svg-point" cx="560" cy="28" r="4.8" stroke-width="2.4"></circle>
          </svg>
          <div class="dash-chart__y" aria-hidden="true"><span>8k</span><span>6k</span><span>4k</span><span>2k</span><span>0</span></div>
        </div>
        <div class="dash-chart__x" aria-hidden="true"><span>05-18</span><span>05-19</span><span>05-20</span><span>05-21</span><span>05-22</span><span>05-23</span><span>05-24</span></div>
      </LumaCard>

      <LumaCard variant="default" padding="none" class="dash-panel">
        <div class="card__head">
          <div><div class="card__title"><LumaIcon name="pie" />渠道构成</div><p class="card__desc">按成交金额占比</p></div>
          <LumaBadge tone="blue" dot>实时</LumaBadge>
        </div>
        <div class="donut-wrap">
          <div class="donut" role="img" aria-label="渠道贡献：抖音 46%，小红书 31%，视频号 23%">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <linearGradient id="tplDonutA" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" class="svg-stop-a"></stop><stop offset="100%" class="svg-stop-b"></stop></linearGradient>
                <linearGradient id="tplDonutB" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" class="svg-stop-blue-a"></stop><stop offset="100%" class="svg-stop-blue-b"></stop></linearGradient>
                <linearGradient id="tplDonutC" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" class="svg-stop-pink-a"></stop><stop offset="100%" class="svg-stop-pink-b"></stop></linearGradient>
              </defs>
              <circle class="svg-track" cx="60" cy="60" r="42" fill="none" stroke-width="12"></circle>
              <circle cx="60" cy="60" r="42" fill="none" stroke="url(#tplDonutA)" stroke-width="12" stroke-linecap="round" stroke-dasharray="102 263.9"></circle>
              <circle cx="60" cy="60" r="42" fill="none" stroke="url(#tplDonutB)" stroke-width="12" stroke-linecap="round" stroke-dasharray="62 263.9" stroke-dashoffset="-126"></circle>
              <circle cx="60" cy="60" r="42" fill="none" stroke="url(#tplDonutC)" stroke-width="12" stroke-linecap="round" stroke-dasharray="44 263.9" stroke-dashoffset="-208"></circle>
            </svg>
            <div class="donut__center"><b>¥76,428.50</b><span>总成交金额</span></div>
          </div>
          <div class="donut-legend">
            <div v-for="channel in channels" :key="channel.name" class="donut-legend__item"><i :style="{ background: channel.color }"></i>{{ channel.name }}<span>{{ channel.value }}%</span><b>{{ channel.amount }}</b></div>
          </div>
        </div>
      </LumaCard>

      <LumaCard variant="default" padding="none" class="dash-panel tpl-analytics-wide">
        <div class="card__head">
          <div><div class="card__title"><LumaIcon name="target" />目标与预算进度</div><p class="card__desc">本周目标达成与预算消耗</p></div>
          <LumaButton variant="link" icon-right="arrow-right" data-toast-title="查看目标详情" data-toast-message="演示环境：打开本周目标拆解。" data-toast-tone="brand">查看目标</LumaButton>
        </div>
        <div class="tpl-goal-grid">
          <LumaKpiExt kind="ring" tone="green" label="目标完成度" icon="check-circle" :percent="82" ring-small="完成度" copy-current="69" copy-total="84" copy-desc="距离本周目标还差 15 条，按当前节奏预计周五达成。" bottom-left="今日已发布 84 条" />
          <LumaKpiExt kind="spark" tone="blue" label="近 7 天净成交" value="¥36,820" sub="+12.4%" icon="trending-up" bottom-left="较上周 +¥4,062" delta="12.4%" />
          <LumaKpiExt kind="bars" tone="gold" label="预算使用" value="72%" sub="剩余 ¥8.4k" icon="wallet" bottom-left="按日匀速消耗" bottom-right="日均 ¥2.8k" />
        </div>
      </LumaCard>
    </div>

    <LumaTableCard
      :columns="campaignColumns"
      icon="chart"
      :show-toolbar="false"
      title="素材表现排行"
    >
      <LumaDataTable :columns="campaignColumns" :rows="campaigns" :show-header="false" :searchable="false" sortable expandable>
        <template #cell-name="{ row }">
          <div class="cell-main"><span class="thumb" :data-tone="String(row.tone)"><LumaIcon name="image" /></span><div><span class="cell-title">{{ row.name }}</span><span class="cell-sub">进行中 · 目标 ROI 4.0</span></div></div>
        </template>
        <template #cell-channel="{ row }"><LumaTag >{{ row.channel }}</LumaTag></template>
        <template #cell-cost="{ row }"><span class="cell-num">{{ row.cost }}</span></template>
        <template #cell-roi="{ row }"><span class="cell-num" style="color:var(--brand-deep);font-weight:650">{{ row.roi }}</span></template>
        <template #cell-progress="{ row }"><LumaProgress :value="Number(row.progress)" :tone="String(row.tone)" small /></template>
        <template #cell-action><LumaTableActions><LumaTableActionButton icon="more-horizontal" label="更多操作" /></LumaTableActions></template>
        <template #expand="{ row }">
          <div class="tpl-expand-row">
            <div class="tpl-expand-item"><span>投放渠道</span><b>{{ row.channel }}</b></div>
            <div class="tpl-expand-item"><span>消耗</span><b>{{ row.cost }}</b></div>
            <div class="tpl-expand-item"><span>投产 ROI</span><b>{{ row.roi }}</b></div>
            <div class="tpl-expand-item"><span>预算使用</span><b>{{ row.progress }}%</b></div>
            <div class="tpl-expand-item"><span>优化建议</span><b>保持当前出价，继续观察 3 天</b></div>
          </div>
        </template>
      </LumaDataTable>
    </LumaTableCard>
  </div>
</template>
