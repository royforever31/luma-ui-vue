<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaIconButton from "@/components/ui/LumaIconButton.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import LumaModal from "@/components/overlay/LumaModal.vue";
import LumaInput from "@/components/form/LumaInput.vue";
import LumaTimePicker from "@/components/form/LumaTimePicker.vue";
import LumaSelect from "@/components/form/LumaSelect.vue";
import { showToast } from "@/composables/toast";

interface CalendarEvent { id: number; date: string; title: string; time: string; channel: string; tone: string; }
const today = "2025-05-24";
const cursor = ref(new Date(2025, 4, 1));
const selectedDate = ref(today);
const modalOpen = ref(false);
const newEvent = reactive({ title: "", time: "10:00", channel: "抖音", tone: "brand" });
const events = ref<CalendarEvent[]>([
  { id: 1, date: "2025-05-06", title: "夏日气泡水 · 15s 种草", time: "09:30", channel: "抖音", tone: "brand" },
  { id: 2, date: "2025-05-12", title: "通勤包里有什么 · 开箱", time: "12:00", channel: "小红书", tone: "blue" },
  { id: 3, date: "2025-05-18", title: "早八人的早餐 · 场景", time: "18:00", channel: "视频号", tone: "gold" },
  { id: 4, date: "2025-05-24", title: "周末露营清单 · 合集", time: "10:30", channel: "小红书", tone: "pink" },
  { id: 5, date: "2025-05-24", title: "办公室咖啡角 vlog", time: "15:00", channel: "抖音", tone: "green" },
  { id: 6, date: "2025-05-28", title: "敏感肌防晒 · 测评", time: "20:00", channel: "视频号", tone: "red" }
]);
const channelOptions = [
  { value: "抖音", label: "抖音", icon: "play" },
  { value: "小红书", label: "小红书", icon: "book-open" },
  { value: "视频号", label: "视频号", icon: "play" }
];
const toneOptions = [
  { value: "brand", label: "品牌" }, { value: "blue", label: "信息" }, { value: "gold", label: "高亮" }, { value: "pink", label: "创意" }
];
function pad2(n: number) { return n < 10 ? `0${n}` : String(n); }
function iso(y: number, m: number, d: number) { return `${y}-${pad2(m + 1)}-${pad2(d)}`; }
const title = computed(() => `${cursor.value.getFullYear()} 年 ${cursor.value.getMonth() + 1} 月`);
const cells = computed(() => {
  const y = cursor.value.getFullYear(), m = cursor.value.getMonth();
  const firstDow = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  const list: Array<{ key: string; day: number; iso?: string; muted?: boolean }> = [];
  for (let i = 0; i < firstDow; i++) list.push({ key: `p${i}`, day: prevDays - firstDow + i + 1, muted: true });
  for (let d = 1; d <= days; d++) list.push({ key: iso(y, m, d), day: d, iso: iso(y, m, d) });
  const rest = (7 - ((firstDow + days) % 7)) % 7;
  for (let i = 1; i <= rest; i++) list.push({ key: `n${i}`, day: i, muted: true });
  return list;
});
const selectedEvents = computed(() => events.value.filter((event) => event.date === selectedDate.value));
function eventsFor(date?: string) { return date ? events.value.filter((event) => event.date === date) : []; }
function move(delta: number) { cursor.value = new Date(cursor.value.getFullYear(), cursor.value.getMonth() + delta, 1); }
function goToday() { cursor.value = new Date(2025, 4, 1); selectedDate.value = today; }
function pick(cell: { iso?: string; muted?: boolean }) { if (cell.iso && !cell.muted) selectedDate.value = cell.iso; }
function openModal() {
  newEvent.title = "";
  modalOpen.value = true;
}
function createEvent() {
  if (!newEvent.title.trim()) { showToast({ title: "请输入日程标题", message: "标题不能为空。", tone: "gold" }); return; }
  events.value.push({ id: Date.now(), date: selectedDate.value, title: newEvent.title.trim(), time: newEvent.time, channel: newEvent.channel, tone: newEvent.tone });
  modalOpen.value = false;
  showToast({ title: "日程已创建", message: `${selectedDate.value} ${newEvent.time} · ${newEvent.title.trim()}`, tone: "green" });
}
</script>

<template>
  <div class="tpl-page">
    <header class="tpl-head">
      <div>
        <span class="eyebrow">Calendar · 内容排期</span>
        <h1>发布日历</h1>
        <p>月视图排期、按日查看日程、新建日程弹窗与渠道色彩标记。</p>
      </div>
      <div class="tpl-head__actions">
        <LumaButton variant="outline" icon="clock" @click="goToday">回到今天</LumaButton>
        <LumaButton icon="plus" @click="openModal">新建日程</LumaButton>
      </div>
    </header>

    <section class="tpl-calendar-layout">
      <div class="card tpl-calendar-card">
        <div class="tpl-calendar-head">
          <div><b>{{ title }}</b><span>共 {{ events.length }} 条排期</span></div>
          <div class="tpl-calendar-nav">
            <LumaIconButton icon="chevron-left" label="上个月" surface @click="move(-1)" />
            <LumaIconButton icon="chevron-right" label="下个月" surface @click="move(1)" />
          </div>
        </div>
        <div class="tpl-calendar-grid">
          <span v-for="dow in ['周一', '周二', '周三', '周四', '周五', '周六', '周日']" :key="dow" class="tpl-calendar-dow">{{ dow }}</span>
          <button
            v-for="cell in cells"
            :key="cell.key"
            class="tpl-calendar-cell"
            :class="{ 'is-muted': cell.muted, 'is-today': cell.iso === today, 'is-selected': cell.iso === selectedDate }"
            type="button"
            :disabled="cell.muted"
            :aria-pressed="cell.iso === selectedDate ? 'true' : 'false'"
            @click="pick(cell)"
          >
            <span class="tpl-calendar-day">{{ cell.day }}</span>
            <span v-if="cell.iso && eventsFor(cell.iso).length" class="tpl-calendar-events">
              <i v-for="event in eventsFor(cell.iso).slice(0, 2)" :key="event.id" :data-tone="event.tone"></i>
              <em v-if="eventsFor(cell.iso).length > 2">+{{ eventsFor(cell.iso).length - 2 }}</em>
            </span>
            <span v-if="cell.iso && eventsFor(cell.iso).length" class="tpl-calendar-mobile-dot" :data-tone="eventsFor(cell.iso)[0].tone"></span>
          </button>
        </div>
      </div>

      <aside class="card tpl-agenda">
        <div class="tpl-agenda__head">
          <div><b>{{ selectedDate }}</b><span>当日 {{ selectedEvents.length }} 条排期</span></div>
          <LumaButton variant="outline" icon="plus" @click="openModal">添加</LumaButton>
        </div>
        <div v-if="selectedEvents.length" class="tpl-agenda__list">
          <div v-for="event in selectedEvents" :key="event.id" class="tpl-agenda-item" :data-tone="event.tone">
            <span class="tpl-agenda-item__bar"></span>
            <div><b>{{ event.title }}</b><span>{{ event.time }} · {{ event.channel }}</span></div>
            <LumaBadge :tone="event.tone" dot>{{ event.channel }}</LumaBadge>
          </div>
        </div>
        <div v-else class="tpl-agenda__empty">
          <span class="icon-tile" data-tone="brand"><LumaIcon name="calendar" /></span>
          <b>当天还没有排期</b>
          <span>点击「新建日程」为这一天安排内容发布。</span>
          <LumaButton variant="outline" icon="plus" @click="openModal">新建日程</LumaButton>
        </div>
        <div class="tpl-agenda__legend">
          <span><i data-tone="brand"></i>品牌</span><span><i data-tone="blue"></i>信息</span><span><i data-tone="gold"></i>高亮</span><span><i data-tone="pink"></i>创意</span>
        </div>
      </aside>
    </section>

    <LumaModal v-model:open="modalOpen" title="新建发布日程" description="为选中的日期安排一条内容发布计划。" icon="calendar" size="sm">
      <div class="field">
        <label class="field__label" for="cal-title"><span class="field__label-text">日程标题<span class="field__req">*</span></span></label>
        <LumaInput id="cal-title" v-model="newEvent.title" placeholder="例如：夏日气泡水 · 新品预告" clearable />
      </div>
      <div class="tpl-form-grid" style="margin-top:12px">
        <div class="field"><span class="field__label">发布日期</span><LumaInput :model-value="selectedDate" readonly aria-label="发布日期" /></div>
        <div class="field"><span class="field__label">发布时间</span><LumaTimePicker v-model="newEvent.time" aria-label="发布时间" /></div>
      </div>
      <div class="tpl-form-grid" style="margin-top:12px">
        <div class="field"><span class="field__label">发布渠道</span><LumaSelect v-model="newEvent.channel" :options="channelOptions" aria-label="发布渠道" /></div>
        <div class="field"><span class="field__label">标记色</span><LumaSelect v-model="newEvent.tone" :options="toneOptions" aria-label="标记色" /></div>
      </div>
      <template #footer="{ close }">
        <LumaButton variant="ghost" @click="close">取消</LumaButton>
        <LumaButton icon="check" @click="createEvent">创建日程</LumaButton>
      </template>
    </LumaModal>
  </div>
</template>
