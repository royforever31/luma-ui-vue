<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { formatBytes, prefersReducedMotion } from "@/utils/format";
import { fileExtension, fileKind } from "@/utils/upload";

export type QueueStatus = "uploading" | "done" | "error";
export interface QueueRow {
  id: string;
  name: string;
  size: number;
  progress: number;
  status: QueueStatus;
}

const props = withDefaults(defineProps<{ initial?: QueueRow[] }>(), { initial: () => [] });
const rows = ref<QueueRow[]>(props.initial.map((row) => ({ ...row })));
const input = ref<HTMLInputElement | null>(null);
const timers = new Map<string, number>();
const uploadingCount = computed(() => rows.value.filter((row) => row.status === "uploading").length);
const doneCount = computed(() => rows.value.filter((row) => row.status === "done").length);
const failedCount = computed(() => rows.value.filter((row) => row.status === "error").length);

function clearTimer(id: string) {
  const timer = timers.get(id);
  if (timer) {
    window.clearTimeout(timer);
    timers.delete(id);
  }
}
function startProgress(id: string, start = 0) {
  clearTimer(id);
  const target = rows.value.find((row) => row.id === id);
  if (!target) return;
  target.status = "uploading";
  target.progress = start;
  if (prefersReducedMotion()) {
    target.progress = 100;
    target.status = "done";
    return;
  }
  let pct = start;
  const tick = () => {
    const row = rows.value.find((item) => item.id === id);
    if (!row || row.status !== "uploading") return;
    pct = Math.min(100, pct + 9 + Math.random() * 14);
    row.progress = Math.round(pct);
    if (pct >= 100) {
      row.progress = 100;
      row.status = "done";
      timers.delete(id);
      return;
    }
    timers.set(id, window.setTimeout(tick, 190));
  };
  timers.set(id, window.setTimeout(tick, 220));
}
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
    startProgress(row.id);
  });
}
function onChange(event: Event) {
  addFiles((event.target as HTMLInputElement).files);
  if (input.value) input.value.value = "";
}
function removeRow(id: string) {
  clearTimer(id);
  rows.value = rows.value.filter((row) => row.id !== id);
}
function retryRow(row: QueueRow) {
  startProgress(row.id);
}
function clearDone() {
  rows.value = rows.value.filter((row) => row.status !== "done");
}
onBeforeUnmount(() => timers.forEach((timer) => window.clearTimeout(timer)));
</script>

<template>
  <div class="upload-queue">
    <div class="upload-queue__bar">
      <label class="btn btn--primary btn--sm upload-trigger">
        <input ref="input" class="upload__input" type="file" multiple aria-label="添加文件到上传队列" @change="onChange">
        <LumaIcon name="upload" />选择文件并上传
      </label>
      <span class="upload-queue__summary" aria-live="polite">
        <template v-if="rows.length">
          <span><b>{{ rows.length }}</b> 个文件</span>
          <span v-if="uploadingCount" class="upload-queue__stat is-uploading">{{ uploadingCount }} 个上传中</span>
          <span v-if="doneCount" class="upload-queue__stat is-done">{{ doneCount }} 个已完成</span>
          <span v-if="failedCount" class="upload-queue__stat is-error">{{ failedCount }} 个失败</span>
        </template>
        <span v-else>选择文件后将在下方显示上传进度与状态</span>
      </span>
      <button v-if="doneCount" class="upload-queue__clear" type="button" @click="clearDone">清除已完成</button>
    </div>
    <ul v-if="rows.length" class="upload-queue__list">
      <li v-for="row in rows" :key="row.id" class="upload-row" :class="`is-${row.status}`">
        <span class="upload-type" :data-kind="fileKind(row.name)">{{ fileExtension(row.name) }}</span>
        <div class="upload-row__body">
          <div class="upload-row__top">
            <b :title="row.name">{{ row.name }}</b>
            <small>{{ formatBytes(row.size) }}</small>
          </div>
          <div class="upload-row__status">
            <template v-if="row.status === 'uploading'">
              <div class="progress progress--sm upload-row__progress" role="progressbar" :aria-label="`${row.name} 上传进度`" :aria-valuenow="Math.round(row.progress)" aria-valuemin="0" aria-valuemax="100">
                <span class="progress__bar" :style="{ width: `${row.progress}%` }"></span>
              </div>
              <span class="upload-row__pct">{{ Math.round(row.progress) }}%</span>
            </template>
            <span v-else-if="row.status === 'done'" class="upload-row__result is-done"><LumaIcon name="check-circle" />上传完成</span>
            <span v-else class="upload-row__result is-error"><LumaIcon name="alert-circle" />上传失败，请重试</span>
          </div>
        </div>
        <div class="upload-row__actions">
          <button v-if="row.status === 'error'" class="upload-row__retry" type="button" @click="retryRow(row)">重试</button>
          <button
            class="icon-btn upload-row__remove"
            type="button"
            :aria-label="row.status === 'uploading' ? `取消上传 ${row.name}` : `移除 ${row.name}`"
            @click="removeRow(row.id)"
          >
            <LumaIcon :name="row.status === 'uploading' ? 'x' : 'trash'" />
          </button>
        </div>
      </li>
    </ul>
    <div v-else class="upload-queue__empty">
      <span class="upload-queue__empty-icon"><LumaIcon name="folder" /></span>
      <span>
        <b>还没有待上传的文件</b>
        <small>点击上方按钮选择文件，添加后会在这里显示进度与状态</small>
      </span>
    </div>
  </div>
</template>
