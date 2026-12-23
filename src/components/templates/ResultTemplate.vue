<script setup lang="ts">
import { ref } from "vue";
import LumaResult from "@/components/feedback/LumaResult.vue";
import LumaSegmented from "@/components/ui/LumaSegmented.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import { showToast } from "@/composables/toast";
import LumaCard from "@/components/ui/LumaCard.vue";

type ResultStatus = "success" | "error" | "warning" | "info" | "403" | "404" | "500" | "maintenance";
const status = ref<ResultStatus>("success");
const options = [
  { value: "success", label: "成功" },
  { value: "error", label: "失败" },
  { value: "warning", label: "警告" },
  { value: "info", label: "提示" },
  { value: "403", label: "403" },
  { value: "404", label: "404" },
  { value: "500", label: "500" },
  { value: "maintenance", label: "维护中" }
];
const hints = [
  { icon: "layout", title: "完整页面形态", desc: "结果页居中展示图标、状态码、标题、说明与操作按钮，可直接作为独立路由页面。" },
  { icon: "shield", title: "权限与异常", desc: "内置 403 / 404 / 500 / 维护中预设，文案与图标语义保持一致。" },
  { icon: "sparkles", title: "可组合动作", desc: "通过默认插槽组合「返回首页」「重试」「联系支持」等操作。" }
];
function retry() { showToast({ title: "正在重试", message: "已重新发起请求（演示环境）。", tone: "brand" }); }
</script>

<template>
  <div class="tpl-page">
    <header class="tpl-head">
      <div>
        <span class="eyebrow">Feedback · 结果页</span>
        <h1>结果与异常状态</h1>
        <p>覆盖成功、失败、警告、提示与 403 / 404 / 500 / 维护中八种状态的结果页模板。</p>
      </div>
    </header>

    <LumaCard variant="default" padding="none" class="tpl-result-card">
      <div class="tpl-result-switch">
        <LumaSegmented v-model="status" :options="options" aria-label="结果页状态" />
      </div>
      <div class="tpl-result-stage">
        <LumaResult :status="status">
          <template #default>
            <LumaButton variant="outline" icon="home" data-toast-title="返回首页" data-toast-message="演示环境：返回工作台首页。" data-toast-tone="brand">返回首页</LumaButton>
            <LumaButton v-if="status === 'error' || status === '500'" icon="refresh" @click="retry">重新尝试</LumaButton>
            <LumaButton v-else-if="status === '403'" icon="shield" data-toast-title="申请权限" data-toast-message="已向管理员发送权限申请。" data-toast-tone="gold">申请权限</LumaButton>
            <LumaButton v-else icon="arrow-right" data-toast-title="继续操作" data-toast-message="演示环境：继续当前流程。" data-toast-tone="brand">继续操作</LumaButton>
          </template>
        </LumaResult>
      </div>
    </LumaCard>

    <div class="tpl-hint-grid">
      <LumaCard variant="default" padding="none" class="tpl-hint-card" v-for="hint in hints" :key="hint.title">
        <span class="icon-tile" data-tone="brand"><LumaIcon :name="hint.icon" /></span>
        <div><b>{{ hint.title }}</b><span>{{ hint.desc }}</span></div>
      </LumaCard>
    </div>
  </div>
</template>
