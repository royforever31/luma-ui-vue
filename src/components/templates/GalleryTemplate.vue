<script setup lang="ts">
import LumaCheckbox from "@/components/form/LumaCheckbox.vue";
import { computed, ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaIconButton from "@/components/ui/LumaIconButton.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import LumaTag from "@/components/ui/LumaTag.vue";
import LumaSegmented from "@/components/ui/LumaSegmented.vue";
import LumaSearchInput from "@/components/form/LumaSearchInput.vue";
import LumaEmpty from "@/components/ui/LumaEmpty.vue";
import LumaModal from "@/components/overlay/LumaModal.vue";
import LumaImagePreview, { type PreviewImage } from "@/components/overlay/LumaImagePreview.vue";
import LumaUploadGallery, { type GalleryUploadItem } from "@/components/form/LumaUploadGallery.vue";
import { showToast } from "@/composables/toast";
import LumaCard from "@/components/ui/LumaCard.vue";

interface MediaItem { id: number; title: string; code: string; tag: string; channel: string; ratio: string; background: string; src?: string; selected: boolean; liked: boolean; }
const view = ref("grid");
const filter = ref("all");
const query = ref("");
const previewOpen = ref(false);
const previewIndex = ref(0);
const uploadOpen = ref(false);
const uploads = ref<GalleryUploadItem[]>([
  { id: "demo-1", name: "夏日气泡水_主视觉.png", size: 4404019, status: "done", progress: 100, background: "linear-gradient(135deg, #0F7B84, #3AB8C2)" },
  { id: "demo-2", name: "通勤包_开箱封面.png", size: 2810399, status: "uploading", progress: 62, background: "linear-gradient(135deg, #2F5F8F, #92B5D8)" },
  { id: "demo-3", name: "排期表_原始图.jpg", size: 6100400, status: "error", progress: 34, background: "linear-gradient(135deg, #B45332, #E7A48A)" }
]);
const items = ref<MediaItem[]>([
  { id: 1, title: "夏日气泡水 · 15s 种草", code: "S-0241", tag: "视频", channel: "抖音", ratio: "9:16", background: "linear-gradient(135deg, #0F7B84 0%, #3AB8C2 55%, #D3F3F5 100%)", src: "/media/gallery-1.svg", selected: false, liked: true },
  { id: 2, title: "通勤包里有什么 · 开箱", code: "S-0238", tag: "图文", channel: "小红书", ratio: "3:4", background: "linear-gradient(135deg, #2F5F8F 0%, #6795C1 55%, #DCE8F4 100%)", src: "/media/gallery-2.svg", selected: false, liked: true },
  { id: 3, title: "早八人的早餐 · 场景", code: "S-0235", tag: "视频", channel: "视频号", ratio: "16:9", background: "linear-gradient(135deg, #C47A27 0%, #E2A044 55%, #FAECD5 100%)", src: "/media/gallery-3.svg", selected: false, liked: false },
  { id: 4, title: "周末露营清单 · 合集", code: "S-0229", tag: "图文", channel: "小红书", ratio: "3:4", background: "linear-gradient(135deg, #C65F9A 0%, #E07DB4 55%, #F8E2F0 100%)", selected: false, liked: false },
  { id: 5, title: "办公室咖啡角 vlog", code: "S-0231", tag: "视频", channel: "抖音", ratio: "9:16", background: "linear-gradient(135deg, #1F8A68 0%, #4EB795 55%, #DAF0E8 100%)", selected: false, liked: true },
  { id: 6, title: "敏感肌防晒 · 测评", code: "S-0224", tag: "图文", channel: "视频号", ratio: "1:1", background: "linear-gradient(135deg, #B45332 0%, #D98161 55%, #F9E5DC 100%)", selected: false, liked: false },
  { id: 7, title: "小户型收纳 · 改造", code: "S-0219", tag: "图文", channel: "小红书", ratio: "3:4", background: "linear-gradient(135deg, #42495C 0%, #8D93A5 55%, #EAECF0 100%)", selected: false, liked: true },
  { id: 8, title: "夏夜微醺 · 新品预热", code: "S-0216", tag: "视频", channel: "抖音", ratio: "9:16", background: "linear-gradient(135deg, #6C5CE0 0%, #9988F3 55%, #ECE8FD 100%)", selected: false, liked: false }
]);
const filterOptions = [
  { value: "all", label: "全部" }, { value: "视频", label: "视频" }, { value: "图文", label: "图文" }, { value: "selected", label: "已选" }, { value: "liked", label: "收藏" }
];
const viewOptions = [
  { value: "grid", label: "网格", icon: "grid" }, { value: "list", label: "列表", icon: "list" }
];
const filtered = computed(() => items.value.filter((item) => {
  if (filter.value === "视频" || filter.value === "图文") { if (item.tag !== filter.value) return false; }
  if (filter.value === "selected" && !item.selected) return false;
  if (filter.value === "liked" && !item.liked) return false;
  const q = query.value.trim().toLowerCase();
  return !q || `${item.title} ${item.code} ${item.channel}`.toLowerCase().includes(q);
}));
const selectedItems = computed(() => items.value.filter((item) => item.selected));
const previewImages = computed<PreviewImage[]>(() => filtered.value.map((item) => ({ src: item.src, background: item.background, title: item.title })));
function preview(item: MediaItem) {
  previewIndex.value = Math.max(0, filtered.value.findIndex((entry) => entry.id === item.id));
  previewOpen.value = true;
}
function toggleSelectAll() {
  const all = filtered.value.length > 0 && filtered.value.every((item) => item.selected);
  filtered.value.forEach((item) => { item.selected = !all; });
}
function clearSelection() { items.value.forEach((item) => { item.selected = false; }); }
function removeSelected() {
  items.value = items.value.filter((item) => !item.selected);
  showToast({ title: "已移除素材", message: `已移除 ${selectedItems.value.length} 个素材（演示环境）。`, tone: "red" });
}
</script>

<template>
  <div class="tpl-page">
    <header class="tpl-head">
      <div>
        <span class="eyebrow">Gallery · 素材画廊</span>
        <h1>视觉素材库</h1>
        <p>网格 / 列表视图切换、搜索筛选、收藏、图片预览、批量选择与上传弹窗。</p>
      </div>
      <div class="tpl-head__actions">
        <LumaButton variant="outline" icon="upload" @click="uploadOpen = true">上传图片</LumaButton>
        <LumaButton icon="plus" data-toast-title="新建素材集" data-toast-message="演示环境：创建新的素材收藏夹。" data-toast-tone="brand">新建素材集</LumaButton>
      </div>
    </header>

    <LumaCard variant="default" padding="none" class="tpl-gallery-toolbar">
      <div class="tpl-gallery-toolbar__left">
        <LumaSearchInput v-model="query" placeholder="搜索素材名称、编号或渠道…" />
        <LumaSegmented v-model="filter" :options="filterOptions" aria-label="素材筛选" />
      </div>
      <div class="tpl-gallery-toolbar__right">
        <LumaSegmented v-model="view" :options="viewOptions" aria-label="视图切换" />
        <LumaIconButton icon="check-circle" label="全选当前" surface @click="toggleSelectAll" />
      </div>
    </LumaCard>

    <div v-if="selectedItems.length" class="luma-table__batch tpl-gallery-batch">
      <span>已选 <b>{{ selectedItems.length }}</b> 个素材</span>
      <div class="luma-table__batch-actions">
        <LumaButton variant="outline" icon="download" data-toast-title="已导出选中素材" data-toast-message="素材包正在打包下载。" data-toast-tone="green">打包下载</LumaButton>
        <LumaButton variant="ghost" icon="trash" @click="removeSelected">移除</LumaButton>
        <LumaButton variant="ghost" @click="clearSelection">取消选择</LumaButton>
      </div>
    </div>

    <section v-if="filtered.length" class="tpl-gallery" :class="`is-${view}`">
      <article v-for="item in filtered" :key="item.id" class="tpl-media-card" :class="{ 'is-selected': item.selected }">
        <div class="tpl-media-card__thumb" :style="item.src ? { backgroundImage: `url(${item.src})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { background: item.background }">
          <span class="tpl-media-card__ratio">{{ item.ratio }}</span>
          <LumaCheckbox class="tpl-media-card__check" :model-value="item.selected" :label="`选择 ${item.title}`" @update:model-value="item.selected = $event" />
          <LumaIconButton class="tpl-media-card__like" :icon="item.liked ? 'heart' : 'star'" :label="item.liked ? '取消收藏' : '收藏'" :aria-pressed="item.liked ? 'true' : 'false'" @click="item.liked = !item.liked" />
          <div class="tpl-media-card__overlay">
            <LumaIconButton icon="eye" label="预览素材" @click="preview(item)" />
            <LumaIconButton icon="download" label="下载素材" @click="showToast({ title: '开始下载', message: item.title, tone: 'brand' })" />
          </div>
        </div>
        <div class="tpl-media-card__body">
          <div class="tpl-media-card__title"><b>{{ item.title }}</b><LumaTag :tone="item.tag === '视频' ? 'brand' : 'blue'">{{ item.tag }}</LumaTag></div>
          <span>{{ item.code }} · {{ item.channel }} · {{ item.ratio }}</span>
        </div>
      </article>
    </section>
    <LumaCard variant="default" padding="none" class="tpl-gallery-empty" v-else>
      <LumaEmpty icon="image" title="没有找到素材" description="调整筛选条件或尝试上传新的图片素材。">
        <LumaButton variant="outline" @click="query = ''; filter = 'all'">重置筛选</LumaButton>
        <LumaButton icon="upload" @click="uploadOpen = true">上传图片</LumaButton>
      </LumaEmpty>
    </LumaCard>

    <LumaModal v-model:open="uploadOpen" title="上传图片素材" description="支持多图上传、进度展示、失败重试与预览。" icon="image">
      <LumaUploadGallery v-model="uploads" :max="8" @preview="preview({ id: 0, title: $event.name, code: '', tag: '图片', channel: '', ratio: '', background: $event.background || 'var(--grad-brand)', selected: false, liked: false })" />
      <template #footer="{ close }">
        <LumaButton variant="ghost" @click="close">关闭</LumaButton>
        <LumaButton icon="check" @click="close(); showToast({ title: '上传完成', message: '已选择的上传任务已加入素材库（演示环境）。', tone: 'green' })">完成上传</LumaButton>
      </template>
    </LumaModal>

    <LumaImagePreview v-model:open="previewOpen" :images="previewImages" :start-index="previewIndex" />
  </div>
</template>
