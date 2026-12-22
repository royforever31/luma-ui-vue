<script setup lang="ts">
import { computed } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

const props = withDefaults(defineProps<{
  status?: "success" | "error" | "warning" | "info" | "403" | "404" | "500" | "maintenance";
  title?: string;
  description?: string;
}>(), { status: "success" });

const presets: Record<string, { icon: string; tone: string; title: string; description: string }> = {
  success: { icon: "check-circle", tone: "green", title: "操作成功", description: "任务已完成，你可以继续下一步操作。" },
  error: { icon: "alert-circle", tone: "red", title: "操作失败", description: "请检查输入内容或稍后重试。" },
  warning: { icon: "alert-triangle", tone: "gold", title: "请注意", description: "当前操作可能需要额外确认。" },
  info: { icon: "info", tone: "blue", title: "提示", description: "这里展示需要关注的信息。" },
  "403": { icon: "shield", tone: "gold", title: "403 · 无访问权限", description: "你当前的角色没有权限访问该资源，请联系管理员开通。" },
  "404": { icon: "search", tone: "blue", title: "404 · 页面不存在", description: "你访问的页面可能已被移动、删除或链接有误。" },
  "500": { icon: "alert-triangle", tone: "red", title: "500 · 服务异常", description: "服务器开小差了，请稍后重试或联系技术支持。" },
  maintenance: { icon: "refresh", tone: "brand", title: "系统维护中", description: "我们正在进行例行升级，预计 10 分钟后恢复服务。" }
};
const preset = computed(() => presets[props.status] || presets.success);
</script>

<template>
  <div class="luma-result" :data-tone="preset.tone" role="status">
    <span class="luma-result__icon"><LumaIcon :name="preset.icon" /></span>
    <span class="luma-result__code" v-if="typeof status !== 'string' || /^\d+$/.test(status)">{{ status }}</span>
    <h3 class="luma-result__title">{{ title || preset.title }}</h3>
    <p class="luma-result__desc">{{ description || preset.description }}</p>
    <div v-if="$slots.default" class="luma-result__actions"><slot /></div>
  </div>
</template>
