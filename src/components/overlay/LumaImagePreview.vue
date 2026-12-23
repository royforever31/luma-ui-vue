<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

export interface PreviewImage {
  type?: "image" | "video" | "audio" | "text" | "pdf";
  src?: string;
  poster?: string;
  background?: string;
  title?: string;
  alt?: string;
  description?: string;
  content?: string;
  mime?: string;
}

const props = withDefaults(defineProps<{
  open: boolean;
  images: PreviewImage[];
  startIndex?: number;
  loop?: boolean;
  showThumbnails?: boolean;
}>(), { startIndex: 0, loop: true, showThumbnails: true });

const emit = defineEmits<{ "update:open": [value: boolean]; "update:index": [index: number] }>();

const MIN_ZOOM = 0.1;
const MAX_ZOOM = 5;
const ZOOM_STEP = 1.2;
const index = ref(props.startIndex);
const zoom = ref(1);
const rotation = ref(0);
const panX = ref(0);
const panY = ref(0);
const dragging = ref(false);
const mediaError = ref(false);
const textLoading = ref(false);
const textCache = reactive<Record<number, string>>({});
const stage = ref<HTMLElement | null>(null);
const canvas = ref<HTMLElement | null>(null);
const videoEl = ref<HTMLVideoElement | null>(null);
const audioEl = ref<HTMLAudioElement | null>(null);
const closeBtn = ref<HTMLButtonElement | null>(null);
let previousFocus: HTMLElement | null = null;
let previousOverflow = "";
let pointerMap = new Map<number, { x: number; y: number }>();
let dragStart = { x: 0, y: 0, panX: 0, panY: 0 };
let pinchStart = { distance: 0, zoom: 1, midX: 0, midY: 0, panX: 0, panY: 0 };

const current = computed(() => props.images[index.value] || props.images[0] || null);
const mediaType = computed(() => {
  const item = current.value;
  if (!item) return "image";
  if (item.type) return item.type;
  if (item.content) return "text";
  if (item.src) {
    if (/\.(mp4|webm|ogv|mov)(\?|$)/i.test(item.src)) return "video";
    if (/\.(mp3|wav|ogg|m4a|aac)(\?|$)/i.test(item.src)) return "audio";
    if (/\.(txt|md|json|csv|log)(\?|$)/i.test(item.src)) return "text";
    if (/\.pdf(\?|$)/i.test(item.src)) return "pdf";
  }
  return "image";
});
const canTransform = computed(() => mediaType.value === "image" || mediaType.value === "text");
const zoomPercent = computed(() => Math.round(zoom.value * 100));
const hasMultiple = computed(() => props.images.length > 1);
const textContent = computed(() => {
  const item = current.value;
  if (!item) return "";
  return item.content ?? textCache[index.value] ?? "";
});
const canDownload = computed(() => Boolean(current.value));
const typeLabels: Record<string, string> = { image: "图片", video: "视频", audio: "音频", text: "文本", pdf: "PDF" };

function clampZoom(value: number) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(value.toFixed(2))));
}
function resetView(keepRotation = false) {
  zoom.value = 1;
  panX.value = 0;
  panY.value = 0;
  if (!keepRotation) rotation.value = 0;
  dragging.value = false;
  pointerMap.clear();
}
function pauseMedia() {
  try { videoEl.value?.pause(); } catch { /* ignore */ }
  try { audioEl.value?.pause(); } catch { /* ignore */ }
}
function loadCurrentText() {
  const item = current.value;
  if (!item || mediaType.value !== "text" || item.content || !item.src || textCache[index.value] !== undefined) return;
  textLoading.value = true;
  fetch(item.src)
    .then((res) => res.text())
    .then((text) => { textCache[index.value] = text; })
    .catch(() => { textCache[index.value] = "文本加载失败，请检查资源地址。"; })
    .finally(() => { textLoading.value = false; });
}
function changeSlide(next: number) {
  if (!props.images.length) return;
  pauseMedia();
  let target = next;
  if (props.loop) target = (next + props.images.length) % props.images.length;
  else target = Math.max(0, Math.min(props.images.length - 1, next));
  if (target === index.value) return;
  index.value = target;
  mediaError.value = false;
  resetView();
  emit("update:index", index.value);
  loadCurrentText();
}
function prev() { if (hasMultiple.value) changeSlide(index.value - 1); }
function next() { if (hasMultiple.value) changeSlide(index.value + 1); }
function close() {
  pauseMedia();
  emit("update:open", false);
}
function zoomAt(clientX: number, clientY: number, nextZoom: number) {
  if (!canTransform.value) return;
  const next = clampZoom(nextZoom);
  const currentZoom = zoom.value;
  if (next === currentZoom) return;
  const rect = stage.value?.getBoundingClientRect();
  if (rect) {
    const cx = clientX - rect.left - rect.width / 2;
    const cy = clientY - rect.top - rect.height / 2;
    const ratio = next / currentZoom;
    panX.value = cx - (cx - panX.value) * ratio;
    panY.value = cy - (cy - panY.value) * ratio;
  }
  zoom.value = next;
  if (next === 1) { panX.value = 0; panY.value = 0; }
}
function zoomStep(direction: number) {
  const rect = stage.value?.getBoundingClientRect();
  const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const cy = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
  zoomAt(cx, cy, direction > 0 ? zoom.value * ZOOM_STEP : zoom.value / ZOOM_STEP);
}
function setZoom(value: number) {
  const rect = stage.value?.getBoundingClientRect();
  const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const cy = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
  zoomAt(cx, cy, value);
}
function rotate(direction: number) {
  if (mediaType.value !== "image" && mediaType.value !== "text") return;
  rotation.value = (rotation.value + direction * 90) % 360;
}
function toggleZoom() {
  if (!canTransform.value) return;
  if (Math.abs(zoom.value - 1) < 0.02) setZoom(2);
  else resetView(true);
}
function onWheel(event: WheelEvent) {
  if (!canTransform.value) return;
  event.preventDefault();
  const factor = event.deltaY < 0 ? 1.14 : 1 / 1.14;
  zoomAt(event.clientX, event.clientY, zoom.value * factor);
}
function onPointerDown(event: PointerEvent) {
  if (!canTransform.value || event.button !== 0) return;
  const target = event.target as HTMLElement;
  if (target.closest("button, a, input, select, video, audio")) return;
  (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
  pointerMap.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (pointerMap.size === 1) {
    dragging.value = true;
    dragStart = { x: event.clientX, y: event.clientY, panX: panX.value, panY: panY.value };
  } else if (pointerMap.size === 2) {
    dragging.value = false;
    const points = Array.from(pointerMap.values());
    const dx = points[0].x - points[1].x;
    const dy = points[0].y - points[1].y;
    pinchStart = {
      distance: Math.hypot(dx, dy) || 1,
      zoom: zoom.value,
      midX: (points[0].x + points[1].x) / 2,
      midY: (points[0].y + points[1].y) / 2,
      panX: panX.value,
      panY: panY.value
    };
  }
}
function onPointerMove(event: PointerEvent) {
  if (!pointerMap.has(event.pointerId)) return;
  pointerMap.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (pointerMap.size === 2) {
    const points = Array.from(pointerMap.values());
    const dx = points[0].x - points[1].x;
    const dy = points[0].y - points[1].y;
    const dist = Math.hypot(dx, dy) || 1;
    const midX = (points[0].x + points[1].x) / 2;
    const midY = (points[0].y + points[1].y) / 2;
    zoom.value = clampZoom(pinchStart.zoom * (dist / pinchStart.distance));
    panX.value = pinchStart.panX + (midX - pinchStart.midX);
    panY.value = pinchStart.panY + (midY - pinchStart.midY);
  } else if (dragging.value) {
    panX.value = dragStart.panX + (event.clientX - dragStart.x);
    panY.value = dragStart.panY + (event.clientY - dragStart.y);
  }
}
function onPointerUp(event: PointerEvent) {
  pointerMap.delete(event.pointerId);
  if (pointerMap.size === 0) dragging.value = false;
  else if (pointerMap.size === 1) {
    const point = Array.from(pointerMap.values())[0];
    dragStart = { x: point.x, y: point.y, panX: panX.value, panY: panY.value };
    dragging.value = true;
  }
}
function togglePlay() {
  if (mediaType.value === "video" && videoEl.value) {
    if (videoEl.value.paused) videoEl.value.play().catch(() => {}); else videoEl.value.pause();
  } else if (mediaType.value === "audio" && audioEl.value) {
    if (audioEl.value.paused) audioEl.value.play().catch(() => {}); else audioEl.value.pause();
  }
}
function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function baseName(value: string) {
  return value.replace(/\.[a-z0-9]+$/i, "") || "luma-media";
}
function downloadCurrent() {
  const item = current.value;
  if (!item) return;
  const title = item.title || item.alt || "luma-media";
  let href = item.src || "";
  let filename = title;
  let revoke = false;
  if (!href && item.content) {
    const blob = new Blob([item.content], { type: item.mime || "text/plain;charset=utf-8" });
    href = URL.createObjectURL(blob);
    filename = /\.[a-z0-9]+$/i.test(title) ? title : `${baseName(title)}.txt`;
    revoke = true;
  } else if (!href) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="800" viewBox="0 0 1280 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0F7B84"/><stop offset=".55" stop-color="#3AB8C2"/><stop offset="1" stop-color="#D3F3F5"/></linearGradient><radialGradient id="r" cx=".82" cy=".16" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="1280" height="800" fill="url(#g)"/><rect width="1280" height="800" fill="url(#r)"/><text x="64" y="700" font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="700" fill="#fff">${escapeXml(title)}</text><text x="66" y="748" font-family="system-ui, -apple-system, sans-serif" font-size="22" fill="#fff" opacity=".8">Luma Design System</text></svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    href = URL.createObjectURL(blob);
    filename = `${baseName(title)}.svg`;
    revoke = true;
  }
  if (href && !/\.[a-z0-9]+(?:\.|$)/i.test(filename)) {
    const match = href.match(/\.[a-z0-9]+(?:\?|$)/i);
    if (match) filename += match[0].replace(/\?$/, "");
  }
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  if (revoke) window.setTimeout(() => URL.revokeObjectURL(href), 1000);
}
function focusables(): HTMLElement[] {
  if (!stage.value) return [];
  return Array.from(stage.value.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), video[controls], audio[controls], [tabindex]:not([tabindex="-1"])'));
}
function onKeydown(event: KeyboardEvent) {
  if (!props.open) return;
  const target = event.target as HTMLElement | null;
  const isForm = !!target && typeof target.closest === "function" && !!target.closest("input, select, textarea");
  if (event.key === "Escape") { event.stopPropagation(); close(); return; }
  if (event.key === "Tab") {
    const list = focusables();
    if (!list.length) return;
    const first = list[0], last = list[list.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    return;
  }
  if (isForm) return;
  if (event.key === "ArrowLeft") { event.preventDefault(); prev(); }
  else if (event.key === "ArrowRight") { event.preventDefault(); next(); }
  else if (event.key === "+" || event.key === "=") { event.preventDefault(); zoomStep(1); }
  else if (event.key === "-" || event.key === "_") { event.preventDefault(); zoomStep(-1); }
  else if (event.key === "0") { event.preventDefault(); resetView(); }
  else if (event.key.toLowerCase() === "r") { event.preventDefault(); rotate(1); }
  else if (event.key === " ") { event.preventDefault(); togglePlay(); }
}
function onFullscreenChange() { /* reserved for native fullscreen integration */ }

watch(() => props.open, (value) => {
  if (value) {
    previousFocus = document.activeElement as HTMLElement | null;
    previousOverflow = document.body.style.overflow;
    document.body.classList.add("viewer-open");
    document.body.style.overflow = "hidden";
    index.value = Math.min(Math.max(0, props.startIndex), Math.max(0, props.images.length - 1));
    mediaError.value = false;
    resetView();
    loadCurrentText();
    nextTick(() => closeBtn.value?.focus());
  } else {
    pauseMedia();
    document.body.classList.remove("viewer-open");
    document.body.style.overflow = previousOverflow;
    previousFocus?.focus?.();
  }
});
watch(() => props.startIndex, (value) => { if (props.open) { index.value = value; resetView(); } });

onMounted(() => {
  document.addEventListener("keydown", onKeydown);
  document.addEventListener("fullscreenchange", onFullscreenChange);
});
onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
  document.removeEventListener("fullscreenchange", onFullscreenChange);
  document.body.classList.remove("viewer-open");
  document.body.style.overflow = previousOverflow;
});
</script>

<template>
  <Teleport to="body">
    <div v-if="open && current" class="luma-image-preview luma-viewer" role="dialog" aria-modal="true" aria-label="媒体预览" @click.self="close">
      <div ref="stage" class="luma-viewer__stage" @wheel="onWheel">
        <header class="luma-viewer__top">
          <div class="luma-viewer__title">
            <b>{{ current.title || current.alt || "媒体预览" }}</b>
            <span>{{ typeLabels[mediaType] || "媒体" }}<template v-if="current.description"> · {{ current.description }}</template></span>
          </div>
          <div class="luma-viewer__top-actions">
            <span class="luma-viewer__counter">{{ index + 1 }} / {{ images.length }}</span>
            <button class="luma-viewer__icon-btn luma-viewer__download" type="button" aria-label="下载当前文件" data-tip="下载" :disabled="!canDownload" @click="downloadCurrent"><LumaIcon name="download" /></button>
            <button ref="closeBtn" class="luma-viewer__icon-btn luma-image-preview__close" type="button" aria-label="关闭预览" data-tip="关闭 Esc" @click="close"><LumaIcon name="x" /></button>
          </div>
        </header>

        <button v-if="hasMultiple" class="luma-image-preview__nav luma-viewer__nav is-prev" type="button" aria-label="上一张" @click="prev"><LumaIcon name="chevron-left" /></button>

        <div
          ref="canvas"
          class="luma-viewer__canvas"
          :class="[`is-${mediaType}`, { 'is-dragging': dragging, 'is-transformable': canTransform }]"
          @dblclick="toggleZoom"
          @pointerdown="onPointerDown"
          @pointermove="onPointerMove"
          @pointerup="onPointerUp"
          @pointercancel="onPointerUp"
          @pointerleave="onPointerUp"
        >
          <div v-if="mediaError" class="luma-viewer__error">
            <LumaIcon name="alert-circle" />
            <b>媒体加载失败</b>
            <span>请检查资源地址或尝试切换其他文件。</span>
            <button class="btn btn--outline btn--sm" type="button" @click="mediaError = false; loadCurrentText()">重新加载</button>
          </div>

          <template v-else-if="mediaType === 'video'">
            <video ref="videoEl" class="luma-viewer__video" :src="current.src" :poster="current.poster" controls playsinline preload="metadata" @error="mediaError = true"></video>
          </template>

          <template v-else-if="mediaType === 'audio'">
            <div class="luma-viewer__audio-card">
              <span class="luma-viewer__audio-art"><LumaIcon name="activity" /></span>
              <b>{{ current.title || "音频文件" }}</b>
              <audio ref="audioEl" class="luma-viewer__audio" :src="current.src" controls preload="metadata" @error="mediaError = true"></audio>
            </div>
          </template>

          <template v-else-if="mediaType === 'text'">
            <div
              class="luma-viewer__transform luma-viewer__text-wrap"
              :style="{ transform: `translate(${panX}px, ${panY}px) scale(${zoom}) rotate(${rotation}deg)` }"
            >
              <pre v-if="!textLoading" class="luma-viewer__text">{{ textContent || "暂无文本内容" }}</pre>
              <div v-else class="luma-viewer__loading"><span class="spinner"></span><span>正在加载文本…</span></div>
            </div>
          </template>

          <template v-else-if="mediaType === 'pdf'">
            <iframe class="luma-viewer__pdf" :src="current.src" :title="current.title || 'PDF 预览'"></iframe>
          </template>

          <template v-else>
            <div
              class="luma-viewer__transform"
              :style="{ transform: `translate(${panX}px, ${panY}px) scale(${zoom}) rotate(${rotation}deg)` }"
            >
              <img v-if="current.src" class="luma-viewer__image" :src="current.src" :alt="current.alt || current.title || '预览图片'" draggable="false" @error="mediaError = true">
              <div v-else class="luma-viewer__placeholder luma-image-preview__placeholder" :style="{ background: current.background || 'var(--grad-brand)' }"><LumaIcon name="image" /></div>
            </div>
          </template>
        </div>

        <button v-if="hasMultiple" class="luma-image-preview__nav luma-viewer__nav is-next" type="button" aria-label="下一张" @click="next"><LumaIcon name="chevron-right" /></button>

        <footer class="luma-viewer__bottom">
          <div class="luma-viewer__toolbar" role="toolbar" aria-label="预览工具栏">
            <template v-if="canTransform">
              <button class="luma-viewer__tool" type="button" aria-label="缩小" data-tip="缩小 −" @click="zoomStep(-1)"><LumaIcon name="minus" /></button>
              <input class="luma-viewer__zoom-range" type="range" :min="MIN_ZOOM" :max="MAX_ZOOM" step="0.01" :value="zoom" aria-label="缩放比例 10% 到 500%" @input="setZoom(Number(($event.target as HTMLInputElement).value))">
              <button class="luma-viewer__tool" type="button" aria-label="放大" data-tip="放大 +" @click="zoomStep(1)"><LumaIcon name="plus" /></button>
              <output class="luma-viewer__zoom-value" aria-live="polite">{{ zoomPercent }}%</output>
              <span class="luma-viewer__divider" aria-hidden="true"></span>
              <button class="luma-viewer__tool" type="button" aria-label="重置缩放" data-tip="重置 0" @click="resetView()"><LumaIcon name="refresh" /></button>
              <button v-if="mediaType === 'image' || mediaType === 'text'" class="luma-viewer__tool" type="button" aria-label="顺时针旋转" data-tip="旋转 R" @click="rotate(1)"><LumaIcon name="rotate-cw" /></button>
            </template>
            <button v-if="mediaType === 'video' || mediaType === 'audio'" class="luma-viewer__tool" type="button" aria-label="播放或暂停" @click="togglePlay"><LumaIcon name="play" /></button>
          </div>
          <div class="luma-image-preview__bar luma-viewer__meta">
            <span class="luma-viewer__meta-title">{{ current.title || current.alt || "媒体预览" }}</span>
            <span class="luma-viewer__meta-hint">滚轮缩放 · 拖动平移 · ← → 切换 · Esc 关闭</span>
            <span class="luma-viewer__meta-count">{{ index + 1 }} / {{ images.length }}</span>
          </div>
        </footer>

        <div v-if="showThumbnails && hasMultiple" class="luma-viewer__thumbs" role="tablist" aria-label="媒体缩略图">
          <button
            v-for="(item, i) in images"
            :key="`${item.title || item.src || i}-${i}`"
            class="luma-viewer__thumb"
            :class="{ 'is-active': i === index }"
            type="button"
            role="tab"
            :aria-selected="i === index ? 'true' : 'false'"
            :aria-label="`第 ${i + 1} 个：${item.title || item.alt || item.type || '媒体'}`"
            @click="changeSlide(i)"
          >
            <span class="luma-viewer__thumb-media" :style="item.src && (item.type === 'image' || !item.type) ? { backgroundImage: `url(${item.src})` } : { background: item.background || 'var(--grad-brand-soft)' }">
              <LumaIcon v-if="item.type === 'video' || /\.(mp4|webm)(\?|$)/i.test(item.src || '')" name="play" />
              <LumaIcon v-else-if="item.type === 'audio' || /\.(mp3|wav)(\?|$)/i.test(item.src || '')" name="activity" />
              <LumaIcon v-else-if="item.type === 'text' || item.content" name="file" />
              <LumaIcon v-else-if="!item.src && !item.background" name="image" />
            </span>
            <span class="luma-viewer__thumb-title">{{ item.title || item.alt || typeLabels[item.type || "image"] }}</span>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
