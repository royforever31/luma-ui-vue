<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import LumaAvatar from "@/components/ui/LumaAvatar.vue";
import LumaIconButton from "@/components/ui/LumaIconButton.vue";
import LumaPopconfirm from "@/components/overlay/LumaPopconfirm.vue";
import LumaSearchInput from "@/components/form/LumaSearchInput.vue";
import LumaSelect from "@/components/form/LumaSelect.vue";
import LumaDateRange from "@/components/form/LumaDateRange.vue";
import LumaDataTable, { type DataColumn, type DataRow } from "@/components/data/LumaDataTable.vue";
import { showToast } from "@/composables/toast";
import { clickOutside } from "@/directives/clickOutside";

const search = ref("");
const status = ref("all");
const region = ref("all");
const dateRange = ref({ start: "2025-05-01", end: "2025-05-31" });
const applied = reactive({ status: "all", region: "all" });
const pageSize = ref(5);
const selected = ref<Array<string | number>>([]);
const loading = ref(false);
const colMenuOpen = ref(false);
const hiddenColumns = ref<string[]>([]);

const statusOptions = [
  { value: "all", label: "全部状态", icon: "layers" },
  { value: "published", label: "已发布", icon: "check-circle" },
  { value: "review", label: "审核中", icon: "clock" },
  { value: "draft", label: "草稿", icon: "edit" },
  { value: "attention", label: "需关注", icon: "alert-triangle" }
];
const regionOptions = [
  { value: "all", label: "全部地区", icon: "globe" },
  { value: "east", label: "华东地区", icon: "globe" },
  { value: "south", label: "华南地区", icon: "globe" },
  { value: "north", label: "华北地区", icon: "globe" }
];
const columns: DataColumn[] = [
  { key: "name", label: "计划 / 素材", sortable: true },
  { key: "channel", label: "渠道", sortable: true },
  { key: "region", label: "地区", sortable: true },
  { key: "status", label: "状态" },
  { key: "budget", label: "预算", align: "right", sortable: true },
  { key: "roi", label: "ROI", align: "right", sortable: true },
  { key: "owner", label: "负责人" },
  { key: "action", label: "操作", align: "right" }
];
const allRows: DataRow[] = [
  { id: "p1", name: "夏日气泡水 · 15s 种草", code: "PLAN-0241", channel: "抖音", region: "east", regionLabel: "华东", status: "published", statusLabel: "已发布", statusTone: "green", budget: "¥42,000", roi: "4.82", owner: "周予", ownerTone: "blue", ownerName: "周", icon: "image", hidden: "夏日气泡水 抖音 华东 已发布 周予" },
  { id: "p2", name: "通勤包里有什么 · 开箱", code: "PLAN-0238", channel: "小红书", region: "south", regionLabel: "华南", status: "published", statusLabel: "已发布", statusTone: "green", budget: "¥28,000", roi: "4.15", owner: "林夏", ownerTone: "brand", ownerName: "林", icon: "image", hidden: "通勤包 小红书 华南 已发布 林夏" },
  { id: "p3", name: "早八人的早餐 · 场景", code: "PLAN-0235", channel: "视频号", region: "north", regionLabel: "华北", status: "review", statusLabel: "审核中", statusTone: "gold", budget: "¥18,500", roi: "3.76", owner: "苏禾", ownerTone: "pink", ownerName: "苏", icon: "play", hidden: "早八 早餐 视频号 华北 审核中 苏禾" },
  { id: "p4", name: "周末露营清单 · 合集", code: "PLAN-0229", channel: "小红书", region: "east", regionLabel: "华东", status: "draft", statusLabel: "草稿", statusTone: "neutral", budget: "¥12,000", roi: "—", owner: "周予", ownerTone: "blue", ownerName: "周", icon: "image", hidden: "露营 清单 小红书 华东 草稿 周予" },
  { id: "p5", name: "办公室咖啡角 vlog", code: "PLAN-0231", channel: "抖音", region: "south", regionLabel: "华南", status: "published", statusLabel: "已发布", statusTone: "green", budget: "¥36,800", roi: "4.46", owner: "林夏", ownerTone: "brand", ownerName: "林", icon: "play", hidden: "咖啡角 vlog 抖音 华南 已发布 林夏" },
  { id: "p6", name: "敏感肌防晒 · 测评", code: "PLAN-0224", channel: "视频号", region: "north", regionLabel: "华北", status: "attention", statusLabel: "需关注", statusTone: "red", budget: "¥22,000", roi: "2.18", owner: "苏禾", ownerTone: "pink", ownerName: "苏", icon: "image", hidden: "防晒 测评 视频号 华北 需关注 苏禾" },
  { id: "p7", name: "小户型收纳 · 改造", code: "PLAN-0219", channel: "小红书", region: "east", regionLabel: "华东", status: "published", statusLabel: "已发布", statusTone: "green", budget: "¥16,000", roi: "3.92", owner: "周予", ownerTone: "blue", ownerName: "周", icon: "image", hidden: "收纳 改造 小红书 华东 已发布 周予" },
  { id: "p8", name: "夏夜微醺 · 新品预热", code: "PLAN-0216", channel: "抖音", region: "south", regionLabel: "华南", status: "review", statusLabel: "审核中", statusTone: "gold", budget: "¥31,000", roi: "—", owner: "林夏", ownerTone: "brand", ownerName: "林", icon: "image", hidden: "夏夜 微醺 抖音 华南 审核中 林夏" },
  { id: "p9", name: "轻食便当 · 工作日午餐", code: "PLAN-0212", channel: "视频号", region: "north", regionLabel: "华北", status: "draft", statusLabel: "草稿", statusTone: "neutral", budget: "¥9,800", roi: "—", owner: "苏禾", ownerTone: "pink", ownerName: "苏", icon: "image", hidden: "轻食 便当 视频号 华北 草稿 苏禾" }
];
const filteredRows = computed(() => allRows.filter((row) => (applied.status === "all" || row.status === applied.status) && (applied.region === "all" || row.region === applied.region)));

function applyFilters() {
  applied.status = status.value;
  applied.region = region.value;
  showToast({ title: "筛选已应用", message: `当前匹配 ${filteredRows.value.length} 条记录。`, tone: "blue" });
}
function resetFilters() {
  status.value = "all";
  region.value = "all";
  search.value = "";
  dateRange.value = { start: "2025-05-01", end: "2025-05-31" };
  applied.status = "all";
  applied.region = "all";
  showToast({ title: "筛选已重置", message: "已恢复默认查询条件。", tone: "neutral" });
}
function refresh() {
  loading.value = true;
  window.setTimeout(() => { loading.value = false; showToast({ title: "数据已刷新", message: "最新投放数据已同步。", tone: "green" }); }, 650);
}
function batchDelete() {
  showToast({ title: "批量操作已执行", message: `已处理 ${selected.value.length} 条记录（演示环境）。`, tone: "red" });
  selected.value = [];
}
function toggleColumn(key: string) {
  if (hiddenColumns.value.includes(key)) {
    hiddenColumns.value = hiddenColumns.value.filter((item) => item !== key);
  } else {
    if (columns.length - hiddenColumns.value.length <= 1) return;
    hiddenColumns.value = [...hiddenColumns.value, key];
  }
}
</script>

<template>
  <div class="tpl-page">
    <header class="tpl-head">
      <div>
        <span class="eyebrow">Campaigns · 投放管理</span>
        <h1>投放计划</h1>
        <p>多条件筛选、排序、列设置、批量操作与分页一体的完整 CRUD 列表页。</p>
      </div>
      <div class="tpl-head__actions">
        <LumaButton variant="outline" icon="download" data-toast-title="导出已开始" data-toast-message="正在生成当前筛选结果的 CSV 文件。" data-toast-tone="green">导出</LumaButton>
        <LumaButton icon="plus" data-toast-title="新建投放计划" data-toast-message="演示环境：这里会打开新建计划表单。" data-toast-tone="brand">新建计划</LumaButton>
      </div>
    </header>

    <section class="card tpl-crud-card">
      <div class="tpl-crud-filter">
        <div class="tpl-filter-grid">
          <div class="field">
            <span class="field__label">关键词</span>
            <LumaSearchInput v-model="search" placeholder="搜索计划…" />
          </div>
          <div class="field">
            <span class="field__label">投放状态</span>
            <LumaSelect v-model="status" :options="statusOptions" aria-label="投放状态" />
          </div>
          <div class="field">
            <span class="field__label">投放地区</span>
            <LumaSelect v-model="region" :options="regionOptions" aria-label="投放地区" />
          </div>
          <div class="field">
            <span class="field__label">投放周期</span>
            <LumaDateRange v-model="dateRange" aria-label="投放周期" />
          </div>
          <div class="tpl-filter-actions">
            <LumaButton icon="filter" @click="applyFilters">查询</LumaButton>
            <LumaButton variant="ghost" @click="resetFilters">重置</LumaButton>
            <span class="tpl-filter-actions__divider" aria-hidden="true"></span>
            <div ref="colMenu" v-click-outside="() => (colMenuOpen = false)" class="dropdown dropdown--end luma-table-cols" :class="{ 'is-open': colMenuOpen }">
              <LumaIconButton icon="sliders" label="列设置" tooltip="列设置" surface :aria-expanded="colMenuOpen ? 'true' : 'false'" @click="colMenuOpen = !colMenuOpen" />
              <div v-show="colMenuOpen" class="menu menu--sm luma-table-cols__menu" role="menu">
                <div class="menu__label">显示列</div>
                <label v-for="column in columns" :key="column.key" class="luma-table-cols__item">
                  <input type="checkbox" :checked="!hiddenColumns.includes(column.key)" @change="toggleColumn(column.key)">
                  <span>{{ column.label }}</span>
                </label>
              </div>
            </div>
            <LumaIconButton icon="refresh" label="刷新数据" tooltip="刷新数据" surface :disabled="loading" @click="refresh" />
          </div>
        </div>
      </div>
      <LumaDataTable
        v-model:page-size="pageSize"
        :columns="columns"
        :rows="filteredRows"
        :show-header="false"
        :hidden-column-keys="hiddenColumns"
        :searchable="false"
        :search-value="search"
        :search-keys="['name', 'code', 'channel', 'statusLabel', 'owner', 'hidden']"
        :page-sizes="[5, 10, 20]"
        sortable
        sticky-header
        expandable
        batch-actions
        show-page-size
        :loading="loading"
        @selection-change="selected = $event"
      >
        <template #cell-name="{ row }">
          <div class="cell-main">
            <span class="thumb" :data-tone="row.status === 'attention' ? 'red' : 'brand'"><LumaIcon :name="String(row.icon)" /></span>
            <div><span class="cell-title">{{ row.name }}</span><span class="cell-sub">{{ row.code }} · {{ row.channel }}</span></div>
          </div>
        </template>
        <template #cell-channel="{ row }"><span class="tag">{{ row.channel }}</span></template>
        <template #cell-region="{ row }">{{ row.regionLabel }}</template>
        <template #cell-status="{ row }"><LumaBadge :tone="String(row.statusTone)" dot>{{ row.statusLabel }}</LumaBadge></template>
        <template #cell-budget="{ row }"><span class="cell-num">{{ row.budget }}</span></template>
        <template #cell-roi="{ row }"><span class="cell-num" style="color:var(--brand-deep);font-weight:650">{{ row.roi }}</span></template>
        <template #cell-owner="{ row }"><span class="owner-cell"><LumaAvatar :name="String(row.ownerName)" :tone="String(row.ownerTone)" size="sm" />{{ row.owner }}</span></template>
        <template #cell-action>
          <LumaIconButton icon="more-horizontal" label="更多操作" />
        </template>
        <template #expand="{ row }">
          <div class="tpl-expand-row">
            <div class="tpl-expand-item"><span>计划编号</span><b>{{ row.code }}</b></div>
            <div class="tpl-expand-item"><span>最近更新</span><b>2025-05-24 09:30</b></div>
            <div class="tpl-expand-item"><span>目标 ROI</span><b>≥ 4.0</b></div>
            <div class="tpl-expand-item"><span>转化目标</span><b>成交金额</b></div>
            <LumaButton variant="link" icon-right="arrow-right" data-toast-title="打开计划详情" data-toast-message="演示环境：进入计划详情页。" data-toast-tone="brand">查看详情</LumaButton>
          </div>
        </template>
        <template #batch-actions>
          <LumaPopconfirm title="归档选中的计划？" description="归档后将停止自动投放，历史数据仍保留。" confirm-text="确认归档" @confirm="batchDelete">
            <template #trigger="{ toggle }">
              <LumaButton variant="outline" icon="folder" @click="toggle">批量归档</LumaButton>
            </template>
          </LumaPopconfirm>
          <LumaButton variant="outline" icon="download" data-toast-title="已导出选中项" data-toast-message="已将选中的计划导出为表格。" data-toast-tone="green">导出选中</LumaButton>
        </template>
      </LumaDataTable>
    </section>
  </div>
</template>
