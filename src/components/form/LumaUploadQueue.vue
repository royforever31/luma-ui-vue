<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { formatBytes, prefersReducedMotion } from "@/utils/format";

export interface QueueRow {
  id: string;
  name: string;
  size: number;
  progress: number;
  status: "uploading" | "done";
}

const props = withDefaults(defineProps<{ initial?: QueueRow[] }>(), { initial: () => [] });
const rows = ref<QueueRow[]>(props.initial.map((row) => ({ ...row })));
const input = ref<HTMLInputElement | null>(null);
const timers = new Set<number>();

function addFiles(files: FileList | null) {
  if (!files || !files.length) return;
  Array.from(files).forEach((file) => {
    const row: QueueRow = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: file.name,
      size: file.size,
      progress: 0,
      status: "uploading"
    };
    rows.value.push(row);
    if (prefersReducedMotion()) {
      row.progress = 100;
      row.status = "done";
      return;
    }
    let pct = 0;
    const tick = () => {
      const target = rows.value.find((item) => item.id === row.id);
      if (!target || target.status === "done") return;
      pct = Math.min(100, pct + 9 + Math.random() * 13);
      target.progress = pct;
      if (pct >= 100) {
        target.status = "done";
        target.progress = 100;
        return;
      }
      const timer = window.setTimeout(tick, 190);
      timers.add(timer);
    };
    const timer = window.setTimeout(tick, 220);
    timers.add(timer);
  });
}
function onChange(event: Event) {
  addFiles((event.target as HTMLInputElement).files);
  if (input.value) input.value.value = "";
}
function removeRow(id: string) {
  rows.value = rows.value.filter((row) => row.id !== id);
}
onBeforeUnmount(() => timers.forEach((timer) => window.clearTimeout(timer)));
</script>

<template>
  <div class="upload-queue">
    <div class="upload-inline" style="flex-wrap:nowrap">
      <label class="btn btn--primary btn--sm upload-trigger">
        <input ref="input" class="upload__input" type="file" multiple aria-label="添加文件到上传队列" @change="onChange">
        <LumaIcon name="upload" />选择文件并上传
      </label>
      <span class="upload-inline__hint">选择文件后将在下方模拟上传进度与完成状态。</span>
    </div>
    <div class="upload-queue" style="margin-top:2px">
      <div v-for="row in rows" :key="row.id" class="upload-row" :class="{ 'is-done': row.status === 'done' }">
        <span class="upload-row__icon"><LumaIcon name="file" /></span>
        <div class="upload-row__body">
          <div class="upload-row__top"><b>{{ row.name }}</b><small>{{ formatBytes(row.size) }}</small></div>
          <div class="progress" :data-tone="row.status === 'done' ? 'green' : 'brand'" role="progressbar" :aria-valuenow="Math.round(row.progress)" aria-valuemin="0" aria-valuemax="100">
            <span class="progress__bar" :style="{ width: `${row.progress}%` }"></span>
          </div>
        </div>
        <span class="upload-row__state" :class="{ 'is-done': row.status === 'done' }">{{ row.status === "done" ? "已完成" : "上传中" }}</span>
        <button class="icon-btn upload-row__remove" type="button" :aria-label="`移除 ${row.name}`" @click="removeRow(row.id)"><LumaIcon name="x" /></button>
      </div>
    </div>
  </div>
</template>
