<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaSteps, { type StepItem } from "@/components/ui/LumaSteps.vue";
import LumaSegmented from "@/components/ui/LumaSegmented.vue";
import LumaForm from "@/components/form/LumaForm.vue";
import LumaFormItem from "@/components/form/LumaFormItem.vue";
import LumaInput from "@/components/form/LumaInput.vue";
import LumaSelect from "@/components/form/LumaSelect.vue";
import LumaNumberInput from "@/components/form/LumaNumberInput.vue";
import LumaDateRange from "@/components/form/LumaDateRange.vue";
import LumaTimeRange from "@/components/form/LumaTimeRange.vue";
import LumaTextarea from "@/components/form/LumaTextarea.vue";
import LumaCheckbox from "@/components/form/LumaCheckbox.vue";
import LumaSwitch from "@/components/form/LumaSwitch.vue";
import LumaDescriptions from "@/components/data/LumaDescriptions.vue";
import LumaResult from "@/components/feedback/LumaResult.vue";
import LumaCard from "@/components/ui/LumaCard.vue";
import type { FormRule } from "@/components/form/formContext";
import { showToast } from "@/composables/toast";

const step = ref(0);
const done = ref(false);
const formRef = ref<InstanceType<typeof LumaForm> | null>(null);
const model = reactive({
  name: "",
  type: "campaign",
  owner: "linxia",
  description: "",
  budget: 30 as number | null,
  dateRange: { start: "2025-05-20", end: "2025-06-20" },
  timeRange: { start: "09:00", end: "20:00" },
  channels: ["douyin", "xhs"] as string[],
  skipWeekend: true,
  notify: true
});
const rules: Record<string, FormRule[]> = {
  name: [{ required: true, message: "请输入活动名称" }, { min: 3, max: 30, message: "名称长度为 3–30 个字符" }],
  owner: [{ required: true, message: "请选择负责人" }],
  budget: [{ validator: (value) => (typeof value === "number" && value >= 1 ? true : "预算不能低于 1 千元") }],
  description: [{ max: 120, message: "备注最多 120 个字符" }]
};

const steps = computed<StepItem[]>(() => [
  { title: "基础信息", desc: "名称、类型与负责人", state: step.value === 0 ? "active" : step.value > 0 ? "done" : "todo" },
  { title: "投放配置", desc: "预算、周期与渠道", state: step.value === 1 ? "active" : step.value > 1 ? "done" : "todo" },
  { title: "确认提交", desc: "核对信息并提交", state: step.value === 2 ? "active" : "todo" }
]);

const typeOptions = [
  { value: "campaign", label: "品牌推广", icon: "rocket" },
  { value: "launch", label: "新品上市", icon: "sparkles" },
  { value: "promo", label: "促销转化", icon: "target" },
  { value: "content", label: "内容种草", icon: "edit" }
];
const ownerOptions = [
  { value: "linxia", label: "林夏 · 投放策略", icon: "user" },
  { value: "zhouyu", label: "周予 · 素材运营", icon: "user" },
  { value: "suhe", label: "苏禾 · 视觉设计", icon: "user" }
];
const channelOptions = [
  { key: "douyin", label: "抖音", icon: "video" },
  { key: "xhs", label: "小红书", icon: "book-open" },
  { key: "video", label: "视频号", icon: "play" },
  { key: "wechat", label: "公众号", icon: "message" }
];

function toggleChannel(key: string) {
  model.channels = model.channels.includes(key) ? model.channels.filter((item) => item !== key) : [...model.channels, key];
}
async function next() {
  if (step.value === 0) {
    if (!formRef.value?.validate()) { showToast({ title: "请完善基础信息", message: "检查带 * 的必填项后再继续。", tone: "gold" }); return; }
    step.value = 1;
  } else if (step.value === 1) {
    if (!model.budget || model.budget < 1) { showToast({ title: "预算无效", message: "预算不能低于 1 千元。", tone: "red" }); return; }
    if (!model.channels.length) { showToast({ title: "请选择投放渠道", message: "至少选择一个渠道。", tone: "gold" }); return; }
    step.value = 2;
  } else {
    done.value = true;
    showToast({ title: "活动已创建", message: `「${model.name}」已进入投放准备队列。`, tone: "green" });
  }
}
function prev() { if (step.value > 0) step.value -= 1; }
function saveDraft() { showToast({ title: "草稿已保存", message: "可以稍后在草稿箱中继续编辑。", tone: "brand" }); }
function reset() {
  step.value = 0; done.value = false;
  Object.assign(model, { name: "", type: "campaign", owner: "linxia", description: "", budget: 30, dateRange: { start: "2025-05-20", end: "2025-06-20" }, timeRange: { start: "09:00", end: "20:00" }, channels: ["douyin", "xhs"], skipWeekend: true, notify: true });
}
function onStepClick(index: number) {
  if (index < step.value) step.value = index;
}
const summaryItems = [
  { label: "活动名称", value: model.name || "—" },
  { label: "活动类型", value: typeOptions.find((item) => item.value === model.type)?.label || "—" },
  { label: "负责人", value: ownerOptions.find((item) => item.value === model.owner)?.label || "—" },
  { label: "预算", value: `${model.budget ?? 0} 千元` },
  { label: "投放周期", value: `${model.dateRange.start} 至 ${model.dateRange.end}` },
  { label: "每日时段", value: `${model.timeRange.start} – ${model.timeRange.end}` },
  { label: "投放渠道", value: model.channels.map((key) => channelOptions.find((item) => item.key === key)?.label).filter(Boolean).join("、") || "—" },
  { label: "跳过周末", value: model.skipWeekend ? "是" : "否" },
  { label: "完成通知", value: model.notify ? "已开启" : "关闭" }
];
</script>

<template>
  <div class="tpl-page">
    <header class="tpl-head">
      <div>
        <span class="eyebrow">Wizard · 创建流程</span>
        <h1>创建投放活动</h1>
        <p>三步式创建向导：基础信息、投放配置、确认提交；支持草稿保存、校验与结果页。</p>
      </div>
      <div class="tpl-head__actions">
        <LumaButton v-if="!done" variant="outline" icon="file" @click="saveDraft">保存草稿</LumaButton>
      </div>
    </header>

    <LumaResult v-if="done" status="success" title="活动创建成功" :description="`「${model.name || '新活动'}」已创建完成，审核通过后将于 ${model.dateRange.start} 自动开始投放。`">
      <template #default>
        <LumaButton variant="outline" icon="refresh" @click="reset">再创建一个</LumaButton>
        <LumaButton icon="arrow-right" data-toast-title="查看投放计划" data-toast-message="演示环境：这里会跳转到投放计划列表。" data-toast-tone="brand">查看活动详情</LumaButton>
      </template>
    </LumaResult>

    <template v-else>
      <LumaCard variant="default" padding="none" class="tpl-wizard-steps">
        <LumaSteps :steps="steps" clickable aria-label="创建活动步骤" @step-click="onStepClick" />
      </LumaCard>

      <LumaCard variant="default" padding="none" class="tpl-wizard-card">
        <LumaForm v-if="step === 0" ref="formRef" :model="model" :rules="rules" layout="vertical" aria-label="基础信息">
          <div class="tpl-form-grid">
            <LumaFormItem prop="name" label="活动名称" required hint="建议包含产品名与活动目标">
              <LumaInput v-model="model.name" placeholder="例如：夏日气泡水 · 618 种草活动" :maxlength="30" show-count />
            </LumaFormItem>
            <LumaFormItem prop="owner" label="负责人" required>
              <LumaSelect v-model="model.owner" :options="ownerOptions" aria-label="负责人" />
            </LumaFormItem>
          </div>
          <LumaFormItem prop="type" label="活动类型" required>
            <LumaSegmented v-model="model.type" :options="typeOptions" fill class="tpl-type-switch" aria-label="活动类型" />
          </LumaFormItem>
          <LumaFormItem prop="description" label="活动备注" optional hint="最多 120 个字符">
            <LumaTextarea v-model="model.description" :maxlength="120" placeholder="补充目标人群、核心卖点或投放注意事项…" />
          </LumaFormItem>
        </LumaForm>

        <LumaForm v-else-if="step === 1" :model="model" layout="vertical" aria-label="投放配置">
          <div class="tpl-form-grid">
            <LumaFormItem prop="budget" label="总预算（千元）" required>
              <LumaNumberInput v-model="model.budget" :min="1" :max="500" :step="5" suffix="千元" aria-label="总预算" />
            </LumaFormItem>
            <LumaFormItem prop="dateRange" label="投放周期" required>
              <LumaDateRange v-model="model.dateRange" aria-label="投放周期" />
            </LumaFormItem>
          </div>
          <LumaFormItem prop="timeRange" label="每日投放时段">
            <LumaTimeRange v-model="model.timeRange" label="" />
          </LumaFormItem>
          <div class="field">
            <span class="field__label">投放渠道</span>
            <div class="tpl-channel-grid">
              <div v-for="channel in channelOptions" :key="channel.key" class="tpl-channel-card" :class="{ 'is-active': model.channels.includes(channel.key) }" role="checkbox" :aria-checked="model.channels.includes(channel.key) ? 'true' : 'false'" tabindex="0" @click="toggleChannel(channel.key)" @keydown.space.prevent="toggleChannel(channel.key)">
                <LumaCheckbox :model-value="model.channels.includes(channel.key)" :label="channel.label" @update:model-value="toggleChannel(channel.key)" @click.stop />
                <LumaIcon :name="channel.icon" />
                <span>{{ channel.label }}</span>
              </div>
            </div>
          </div>
          <div class="tpl-switch-row">
            <div><b>跳过周末</b><span>周六、周日暂停自动投放</span></div>
            <LumaSwitch v-model="model.skipWeekend" label="跳过周末" />
          </div>
          <div class="tpl-switch-row">
            <div><b>完成通知</b><span>活动开始与结束时发送站内通知</span></div>
            <LumaSwitch v-model="model.notify" label="完成通知" />
          </div>
        </LumaForm>

        <div v-else>
          <div class="tpl-summary-head">
            <span class="icon-tile" data-tone="brand"><LumaIcon name="check-circle" /></span>
            <div><b>请确认活动信息</b><span>提交后将进入审核队列，预计 30 分钟内完成审核。</span></div>
          </div>
          <LumaDescriptions :items="summaryItems" :columns="2" bordered />
        </div>

        <div class="tpl-wizard-actions">
          <LumaButton v-if="step > 0" variant="ghost" icon="chevron-left" @click="prev">上一步</LumaButton>
          <span class="tpl-spacer"></span>
          <LumaButton v-if="step < 2" icon-right="arrow-right" @click="next">下一步</LumaButton>
          <LumaButton v-else icon="send" @click="next">确认创建</LumaButton>
        </div>
      </LumaCard>
    </template>
  </div>
</template>
