<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaCard from "@/components/ui/LumaCard.vue";
import LumaPageHeader from "@/components/ui/LumaPageHeader.vue";
import LumaHeroPanel from "@/components/ui/LumaHeroPanel.vue";
import LumaList from "@/components/ui/LumaList.vue";
import LumaListItem from "@/components/ui/LumaListItem.vue";
import LumaPriceCard from "@/components/ui/LumaPriceCard.vue";
import LumaCalendar from "@/components/ui/LumaCalendar.vue";
import LumaOtpInput from "@/components/form/LumaOtpInput.vue";
import LumaKanbanBoard from "@/components/ui/LumaKanbanBoard.vue";
import LumaMediaCard from "@/components/ui/LumaMediaCard.vue";
import LumaTableFilterBar from "@/components/ui/LumaTableFilterBar.vue";


import LumaTooltip from "@/components/ui/LumaTooltip.vue";
import LumaEmpty from "@/components/ui/LumaEmpty.vue";
import LumaSkeleton from "@/components/ui/LumaSkeleton.vue";
import LumaTag from "@/components/ui/LumaTag.vue";
import LumaStatusDot from "@/components/ui/LumaStatusDot.vue";
import LumaKbd from "@/components/ui/LumaKbd.vue";
import LumaDivider from "@/components/ui/LumaDivider.vue";
import LumaMenu, { type MenuGroup } from "@/components/ui/LumaMenu.vue";
import LumaCollapse, { type CollapseItem } from "@/components/ui/LumaCollapse.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaIconButton from "@/components/ui/LumaIconButton.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import LumaChip from "@/components/ui/LumaChip.vue";
import LumaAvatar from "@/components/ui/LumaAvatar.vue";
import LumaSegmented from "@/components/ui/LumaSegmented.vue";
import LumaTabs from "@/components/ui/LumaTabs.vue";
import LumaBreadcrumbs from "@/components/ui/LumaBreadcrumbs.vue";
import LumaSteps from "@/components/ui/LumaSteps.vue";
import LumaInput from "@/components/form/LumaInput.vue";
import LumaTextarea from "@/components/form/LumaTextarea.vue";
import LumaSelect from "@/components/form/LumaSelect.vue";
import LumaStepper from "@/components/form/LumaStepper.vue";
import LumaSlider from "@/components/form/LumaSlider.vue";
import LumaSwitch from "@/components/form/LumaSwitch.vue";
import LumaCheckbox from "@/components/form/LumaCheckbox.vue";
import LumaRadioGroup from "@/components/form/LumaRadioGroup.vue";
import LumaDateRange from "@/components/form/LumaDateRange.vue";
import LumaTimePicker from "@/components/form/LumaTimePicker.vue";
import LumaTimeRange from "@/components/form/LumaTimeRange.vue";
import LumaUploadDropzone, { type UploadFileItem } from "@/components/form/LumaUploadDropzone.vue";
import LumaUploadInline from "@/components/form/LumaUploadInline.vue";
import LumaAvatarUpload from "@/components/form/LumaAvatarUpload.vue";
import LumaUploadQueue, { type QueueRow } from "@/components/form/LumaUploadQueue.vue";
import LumaDropdown from "@/components/overlay/LumaDropdown.vue";
import LumaSplitButton from "@/components/ui/LumaSplitButton.vue";
import LumaModal from "@/components/overlay/LumaModal.vue";
import LumaDrawer from "@/components/overlay/LumaDrawer.vue";
import LumaAlert from "@/components/feedback/LumaAlert.vue";
import LumaProgress from "@/components/feedback/LumaProgress.vue";
import LumaSpinner from "@/components/feedback/LumaSpinner.vue";
import LumaKpiCard from "@/components/data/LumaKpiCard.vue";
import LumaKpiExt from "@/components/data/LumaKpiExt.vue";
import LumaDataTable, { type DataColumn, type DataRow } from "@/components/data/LumaDataTable.vue";
import LumaPagination from "@/components/data/LumaPagination.vue";
import LumaTimeline, { type TimelineItem } from "@/components/data/LumaTimeline.vue";
import LumaDescriptions from "@/components/data/LumaDescriptions.vue";
import LumaTree, { type TreeNode } from "@/components/data/LumaTree.vue";
import LumaTransfer from "@/components/data/LumaTransfer.vue";
import LumaStatistic from "@/components/data/LumaStatistic.vue";
import LumaCountdown from "@/components/data/LumaCountdown.vue";
import LumaCascader from "@/components/form/LumaCascader.vue";
import LumaTour, { type TourStep } from "@/components/overlay/LumaTour.vue";
import LumaCarousel, { type CarouselItem } from "@/components/data/LumaCarousel.vue";
import LumaResult from "@/components/feedback/LumaResult.vue";
import LumaProgressCircle from "@/components/feedback/LumaProgressCircle.vue";
import LumaPopover from "@/components/overlay/LumaPopover.vue";
import LumaPopconfirm from "@/components/overlay/LumaPopconfirm.vue";
import LumaImagePreview, { type PreviewImage } from "@/components/overlay/LumaImagePreview.vue";
import LumaForm from "@/components/form/LumaForm.vue";
import LumaFormItem from "@/components/form/LumaFormItem.vue";
import LumaNumberInput from "@/components/form/LumaNumberInput.vue";
import LumaSearchInput from "@/components/form/LumaSearchInput.vue";
import LumaDatePicker from "@/components/form/LumaDatePicker.vue";
import LumaDateTimePicker from "@/components/form/LumaDateTimePicker.vue";
import LumaMultiSelect from "@/components/form/LumaMultiSelect.vue";
import LumaAutoComplete from "@/components/form/LumaAutoComplete.vue";
import LumaRangeSlider from "@/components/form/LumaRangeSlider.vue";
import LumaColorPicker from "@/components/form/LumaColorPicker.vue";
import LumaUploadGallery, { type GalleryUploadItem } from "@/components/form/LumaUploadGallery.vue";
import type { FormRule } from "@/components/form/formContext";
import { showToast } from "@/composables/toast";
import { clickOutside } from "@/directives/clickOutside";
import { showNotification } from "@/composables/notification";

function svgData(svg: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
const avatarSample = svgData(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#B45332"/><stop offset="1" stop-color="#E7A48A"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFF4EA"/><stop offset="1" stop-color="#F5C9AD"/></linearGradient></defs><rect width="240" height="240" fill="url(#a)"/><circle cx="198" cy="38" r="64" fill="rgba(255,255,255,.14)"/><circle cx="52" cy="208" r="88" fill="rgba(255,255,255,.08)"/><circle cx="120" cy="96" r="38" fill="url(#b)"/><path d="M48 240c4-52 34-80 72-80s68 28 72 80z" fill="url(#b)"/><path d="M85 96c3-28 18-43 36-43s34 15 36 42c-12-5-22-13-28-24-8 14-24 22-44 25z" fill="#432B3A" opacity=".8"/></svg>`);
const coverSample = svgData(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#22345C"/><stop offset=".55" stop-color="#6B86B8"/><stop offset="1" stop-color="#E8C5AE"/></linearGradient><linearGradient id="d" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1B2B4C"/><stop offset="1" stop-color="#3F5E8F"/></linearGradient></defs><rect width="640" height="360" fill="url(#c)"/><circle cx="470" cy="114" r="56" fill="#F5D6BA" opacity=".92"/><circle cx="470" cy="114" r="86" fill="#F5D6BA" opacity=".14"/><path d="M0 300c104-72 194-108 294-82 84 22 138 86 220 68 48-10 90-38 126-76v150H0z" fill="url(#d)" opacity=".82"/><path d="M0 330c128-46 236-52 348-20 112 32 198 8 292-38v88H0z" fill="#17243F" opacity=".8"/><path d="M68 78h176" stroke="rgba(255,255,255,.5)" stroke-width="2" stroke-linecap="round"/><path d="M68 94h112" stroke="rgba(255,255,255,.3)" stroke-width="2" stroke-linecap="round"/></svg>`);

const role = ref("editor");
const segmentRange = ref("7d");
const density = ref("comfortable");
const glow = ref(64);
const budget = ref(40);
const checkA = ref(true);
const checkB = ref(false);
const checkC = ref(true);
const checkIndeterminate = ref(false);
const radioPace = ref("daily");
const switches = reactive({ auto: true, sync: true, weekday: false, locked: true });
const textarea = ref("面向 22–30 岁通勤人群，突出「0 糖 0 脂」与便携瓶身；周末加投种草笔记。");
const formName = ref("");
const password = ref("luma-2025");
const workspace = ref("luma-studio");
const email = ref("linxia@luma");
const phone = ref("138 **** 6621");
const memberId = ref("LM-000812");
const region = ref("all");
const inviteEmail = ref("");
const modalOpen = ref(false);
const drawerOpen = ref(false);
const confirmOpen = ref(false);
const dateRange = ref({ start: "2025-05-06", end: "2025-06-15" });
const singleTime = ref("09:30");
const timeRange = ref({ start: "09:30", end: "18:00" });
const dropFiles = ref<UploadFileItem[]>([
  { id: "sample-drop-1", name: "品牌活动_主视觉.png", size: 3879731, type: "image/png" }
]);
const inlineFiles = ref<UploadFileItem[]>([
  { id: "sample-1", name: "投放简报_brief.pdf", size: 2202009, type: "application/pdf" },
  { id: "sample-2", name: "排期表_0524.xlsx", size: 866304, type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }
]);
const avatarUrl = ref(avatarSample);
const coverUrl = ref(coverSample);
const queueInitial: QueueRow[] = [
  { id: "q1", name: "夏日气泡水_主视觉.png", size: 4404019, progress: 100, status: "done" },
  { id: "q2", name: "投放排期表_v2.pdf", size: 1887436, progress: 62, status: "uploading" },
  { id: "q3", name: "口播脚本_终稿.docx", size: 648192, progress: 0, status: "error" }
];
const activeNavTab = ref("overview");
const activePillTab = ref("all");
const visibleAlerts = ref<string[]>(["blue", "green", "gold"]);
function closeAlert(id: string) {
  visibleAlerts.value = visibleAlerts.value.filter((item) => item !== id);
}
const chips = ref([
  { id: "c1", label: "已发布", count: 42, active: true },
  { id: "c2", label: "抖音", count: 24, active: false },
  { id: "c3", label: "视频素材", count: 18, active: false },
  { id: "c4", label: "近 7 天", count: 16, active: false }
]);
const radioOptions = [
  { value: "daily", label: "按天投放", hint: "每天固定时段集中曝光" },
  { value: "continuous", label: "持续投放" },
  { value: "uniform", label: "匀速投放", hint: "按小时均匀分配预算" },
  { value: "auto", label: "智能托管（即将上线）", disabled: true }
];
const regionOptions = [
  { value: "all", label: "全部地区", icon: "globe" },
  { value: "east", label: "华东地区", icon: "globe" },
  { value: "south", label: "华南地区", icon: "globe" },
  { value: "north", label: "华北地区", icon: "globe" }
];
const segmentOptions = [
  { value: "7d", label: "近 7 天" },
  { value: "30d", label: "近 30 天" },
  { value: "90d", label: "近 90 天" }
];
const densityOptions = [
  { value: "comfortable", label: "舒适", icon: "list" },
  { value: "compact", label: "紧凑", icon: "table" }
];
const navTabs = [
  { value: "overview", label: "概览" },
  { value: "assets", label: "素材", count: 12 },
  { value: "activity", label: "动态", count: 3 },
  { value: "settings", label: "设置" }
];
const pillTabs = [
  { value: "all", label: "全部", count: 8 },
  { value: "video", label: "视频", count: 5 },
  { value: "article", label: "图文", count: 3 }
];
const invitationOptions = [
  { value: "editor", label: "编辑者", icon: "edit" },
  { value: "admin", label: "管理员", icon: "shield" }
];
const breadcrumbItems = [
  { label: "工作台", to: "/layouts" },
  { label: "项目", to: "/layouts" },
  { label: "春日气泡水推广", to: "/layouts" },
  { label: "概览" }
];
const activeStep = ref(2);
const stepItems = computed(() => [
  { title: "确认目标", desc: "已确认预算与人群", state: activeStep.value > 0 ? "done" as const : "todo" as const },
  { title: "制作素材", desc: "12 个素材已过审", state: activeStep.value > 1 ? "done" as const : activeStep.value === 1 ? "active" as const : "todo" as const },
  { title: "投放测试", desc: "当前阶段 · 预计 2 天", state: activeStep.value === 2 ? "active" as const : activeStep.value > 2 ? "done" as const : "todo" as const },
  { title: "全量发布", desc: "等待上一阶段完成", state: activeStep.value === 3 ? "active" as const : "todo" as const }
]);
function selectStep(index: number) {
  activeStep.value = index;
  showToast({ title: `已切换到「${stepItems.value[index].title}」`, message: "只有步骤圆点与文字区域可点击，连接线不响应点击。", tone: "brand" });
}

const kpis = [
  { tone: "blue", label: "整体消耗", value: "¥1,876.39", note: "素材交易明细合计", icon: "wallet", delta: "4.2% 较昨日", deltaIcon: "arrow-down-right", deltaTone: "green" },
  { tone: "blue", label: "整体成交金额", value: "¥7,664.72", note: "Top 10 素材贡献 63.00%", icon: "trending-up", delta: "12.4% 较上周", deltaIcon: "arrow-up-right", deltaTone: "green" },
  { tone: "gold", label: "投产 ROI", value: "3.93", note: "整体成交 ÷ 整体消耗，不扣退款", icon: "target", delta: "高于均值 12%", deltaIcon: "sparkles", deltaTone: "gold", highlight: true },
  { tone: "red", label: "24h 退款率", value: "3.47%", note: "24h 净成交 ¥7,662.33", icon: "refresh", delta: "0.4% 较昨日", deltaIcon: "arrow-down-right", deltaTone: "green" },
  { tone: "green", label: "成交订单", value: "128", note: "有成交 64 个 · 零成交 57 个", icon: "chart", delta: "8.2% 较上周", deltaIcon: "arrow-up-right", deltaTone: "green" },
  { tone: "pink", label: "新增素材", value: "121", note: "有成交 64 个 · 零成交 57 个", icon: "image", delta: "5 条 本周新增", deltaIcon: "plus", deltaTone: "pink" }
];

const extSpark = ref<InstanceType<typeof LumaKpiExt> | null>(null);
const extRing = ref<InstanceType<typeof LumaKpiExt> | null>(null);
const extBars = ref<InstanceType<typeof LumaKpiExt> | null>(null);
function replayKpi() {
  extSpark.value?.replay();
  extRing.value?.replay();
  extBars.value?.replay();
}

const tableColumns: DataColumn[] = [
  { key: "name", label: "素材", sortable: true },
  { key: "platform", label: "平台", width: "96px", sortable: true },
  { key: "status", label: "状态", width: "108px" },
  { key: "cost", label: "消耗", align: "right", width: "116px", sortable: true },
  { key: "roi", label: "ROI", align: "right", width: "80px", sortable: true },
  { key: "owner", label: "负责人", width: "108px" },
  { key: "action", label: "操作", align: "right", width: "72px" }
];
const tableRows: DataRow[] = [
  { id: "s1", name: "夏日气泡水 · 15s 种草", code: "S-0241", platform: "抖音", status: "已发布", statusTone: "green", date: "2025-05-24", cost: "¥6,420.00", roi: "4.82", owner: "周予", ownerTone: "blue", ownerName: "周", thumbTone: "brand", thumbIcon: "image", hidden: "已发布 抖音 夏日气泡水 周予 已发布" },
  { id: "s2", name: "通勤包里有什么 · 开箱", code: "S-0238", platform: "小红书", status: "已发布", statusTone: "green", date: "2025-05-23", cost: "¥4,180.00", roi: "4.15", owner: "林夏", ownerTone: "brand", ownerName: "林", thumbTone: "blue", thumbIcon: "image", hidden: "已发布 小红书 通勤包 林夏 已发布" },
  { id: "s3", name: "早八人的早餐 · 场景", code: "S-0235", platform: "视频号", status: "待发布", statusTone: "gold", date: "2025-05-21", cost: "¥3,260.00", roi: "3.76", owner: "苏禾", ownerTone: "pink", ownerName: "苏", thumbTone: "gold", thumbIcon: "image", hidden: "待发布 视频号 早餐 苏禾 待发布" },
  { id: "s4", name: "周末露营清单 · 合集", code: "S-0229", platform: "小红书", status: "已排期", statusTone: "blue", date: "2025-05-19", cost: "¥2,910.00", roi: "3.42", owner: "周予", ownerTone: "blue", ownerName: "周", thumbTone: "pink", thumbIcon: "image", hidden: "已排期 小红书 露营 周予 已排期" },
  { id: "s5", name: "新品尝鲜 · 图文", code: "S-0224", platform: "抖音", status: "草稿", statusTone: "neutral", date: "2025-05-17", cost: "¥0.00", roi: "—", owner: "苏禾", ownerTone: "pink", ownerName: "苏", thumbTone: "neutral", thumbIcon: "image", hidden: "草稿 抖音 新品 苏禾 草稿" }
];
const tableSearch = ref("");
const tableStatus = ref("all");
const tablePlatform = ref("all");
const tableDateRange = ref({ start: "2025-05-01", end: "2025-05-31" });
const appliedTable = reactive({ status: "all", platform: "all", dateRange: { start: "2025-05-01", end: "2025-05-31" } });
const tableStatusOptions = [
  { value: "all", label: "全部状态" },
  { value: "已发布", label: "已发布" },
  { value: "待发布", label: "待发布" },
  { value: "已排期", label: "已排期" },
  { value: "草稿", label: "草稿" }
];
const tablePlatformOptions = [
  { value: "all", label: "全部平台" },
  { value: "抖音", label: "抖音" },
  { value: "小红书", label: "小红书" },
  { value: "视频号", label: "视频号" }
];
const tableRowsFiltered = computed(() => tableRows.filter((row) => {
  if (appliedTable.status !== "all" && row.status !== appliedTable.status) return false;
  if (appliedTable.platform !== "all" && row.platform !== appliedTable.platform) return false;
  if (appliedTable.dateRange.start && String(row.date) < appliedTable.dateRange.start) return false;
  if (appliedTable.dateRange.end && String(row.date) > appliedTable.dateRange.end) return false;
  return true;
}));
const tableHidden = ref<string[]>([]);
const tableColMenuOpen = ref(false);
const tableColMenu = ref<HTMLElement | null>(null);
const tableLoading = ref(false);
const tableSelected = ref<Array<string | number>>([]);
const tablePageSize = ref(5);
function applyTableFilters() {
  appliedTable.status = tableStatus.value;
  appliedTable.platform = tablePlatform.value;
  appliedTable.dateRange = { ...tableDateRange.value };
  showToast({ title: "筛选已应用", message: `当前匹配 ${tableRowsFiltered.value.length} 条素材。`, tone: "blue" });
}
function resetTableFilters() {
  tableSearch.value = "";
  tableStatus.value = "all";
  tablePlatform.value = "all";
  tableDateRange.value = { start: "2025-05-01", end: "2025-05-31" };
  appliedTable.status = "all";
  appliedTable.platform = "all";
  appliedTable.dateRange = { start: "2025-05-01", end: "2025-05-31" };
  showToast({ title: "筛选已重置", message: "已恢复默认查询条件。", tone: "neutral" });
}
function refreshTableData() {
  tableLoading.value = true;
  window.setTimeout(() => { tableLoading.value = false; showToast({ title: "数据已刷新", message: "最新素材数据已同步。", tone: "green" }); }, 650);
}
function toggleTableColumn(key: string) {
  if (tableHidden.value.includes(key)) tableHidden.value = tableHidden.value.filter((item) => item !== key);
  else {
    if (tableColumns.length - tableHidden.value.length <= 1) return;
    tableHidden.value = [...tableHidden.value, key];
  }
}
function toast(title = "操作完成", message = "这是演示环境的轻提示反馈。", tone = "brand") {
  showToast({ title, message, tone: tone as "brand" });
}

const formModel = reactive({ name: "", email: "", plan: "team", note: "" });
const formRules: Record<string, FormRule[]> = {
  name: [{ required: true, message: "请输入项目名称" }, { min: 2, max: 20, message: "项目名称长度为 2–20 个字符" }],
  email: [{ required: true, message: "请输入负责人邮箱" }, { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "邮箱格式不正确" }]
};
const formRef = ref<InstanceType<typeof LumaForm> | null>(null);
const numberValue = ref<number | null>(30);
const searchValue = ref("");
const autoValue = ref("");
const autoOptions = ["夏日气泡水推广", "夏日气泡水 · 15s 种草", "通勤包开箱脚本", "早八人的早餐", "周末露营清单", "办公室咖啡角"];
const singleDate = ref("2025-05-20");
const formTime = ref("09:30");
const dateTimeValue = ref({ date: "2025-05-20", time: "09:30" });
const multiOptions = [
  { value: "douyin", label: "抖音", description: "短视频与直播投放" },
  { value: "xhs", label: "小红书", description: "图文种草与搜索" },
  { value: "video", label: "视频号", description: "微信生态内容分发" },
  { value: "wechat", label: "公众号", description: "深度内容与私域" }
];
const multiValue = ref(["douyin", "xhs"]);
const transferData = [
  { key: "c1", label: "抖音", description: "短视频平台" }, { key: "c2", label: "小红书", description: "生活方式社区" },
  { key: "c3", label: "视频号", description: "微信视频内容" }, { key: "c4", label: "公众号", description: "深度图文内容" },
  { key: "c5", label: "B 站", description: "中长视频社区" }
];
const transferValue = ref(["c2"]);
const colorValue = ref("#0F7B84");
const rangePair = ref<[number, number]>([20, 70]);
const galleryItems = ref<GalleryUploadItem[]>([
  { id: "g1", name: "夏日气泡水_主视觉.png", size: 4404019, status: "done", progress: 100, background: "linear-gradient(135deg, #0F7B84, #3AB8C2)" },
  { id: "g2", name: "通勤包_开箱封面.png", size: 2810399, status: "uploading", progress: 62, background: "linear-gradient(135deg, #2F5F8F, #92B5D8)" },
  { id: "g3", name: "排期表_原始图.jpg", size: 6100400, status: "error", progress: 34, background: "linear-gradient(135deg, #B45332, #E7A48A)" }
]);
const previewOpen = ref(false);
const mediaViewerOpen = ref(false);
const mediaViewerIndex = ref(0);
const mediaViewerItems: PreviewImage[] = [
  { src: "/media/gallery-1.svg", title: "夏日气泡水 · 主视觉", description: "SVG 示例图片", type: "image" },
  { src: "/media/gallery-2.svg", title: "通勤包里有什么 · 开箱", description: "SVG 示例图片", type: "image" },
  { src: "/media/gallery-3.svg", title: "早八人的早餐 · 场景", description: "SVG 示例图片", type: "image" },
  { src: "/media/sample-video.mp4", title: "产品演示视频", description: "MP4 · 4 秒测试视频", type: "video" },
  { src: "/media/sample-audio.mp3", title: "提示音示例", description: "MP3 · 6 秒音频", type: "audio" },
  { src: "/media/sample-document.txt", title: "媒体预览使用说明", description: "TXT 文本文件 · 支持缩放与拖动", type: "text" }
];
const previewImages: PreviewImage[] = [
  { background: "linear-gradient(135deg, #0F7B84, #3AB8C2 55%, #D3F3F5)", title: "夏日气泡水 · 主视觉" },
  { background: "linear-gradient(135deg, #2F5F8F, #6795C1 55%, #DCE8F4)", title: "通勤包开箱 · 封面" },
  { background: "linear-gradient(135deg, #C47A27, #E2A044 55%, #FAECD5)", title: "早八早餐 · 场景" }
];
const menuGroups: MenuGroup[] = [
  { label: "工作台", items: [
    { key: "dashboard", label: "数据总览", icon: "grid", badge: 3 },
    { key: "analytics", label: "数据分析", icon: "chart" },
    { key: "library", label: "素材库", icon: "layers", children: [
      { key: "library-all", label: "全部素材", icon: "image" },
      { key: "library-star", label: "我的收藏", icon: "star" }
    ] },
    { key: "disabled", label: "高级实验", icon: "zap", disabled: true }
  ] },
  { label: "协作", items: [{ key: "team", label: "团队成员", icon: "users" }, { key: "settings", label: "工作区设置", icon: "settings" }] }
];
const activeMenuKey = ref("library-all");
const collapseItems: CollapseItem[] = [
  { key: "c1", title: "如何切换主色方案与明暗主题？", icon: "palette", content: "点击右上角外观菜单，可在 6 套主色与浅色 / 深色 / 系统模式之间即时切换，设置会自动保存在本地。" },
  { key: "c2", title: "为什么控件统一为 32px？", icon: "ruler", content: "紧凑后台优先保证信息密度；中号与大号控件样式已移除，所有交互控件默认统一为 32px。" },
  { key: "c3", title: "组件库是否支持按需引入？", icon: "box", content: "所有组件均为独立 Vue SFC，可按目录直接引入；样式基于 Tokens 与基础组件样式。" }
];
const collapseKeys = ref(["c1"]);
const treeData: TreeNode[] = [
  { key: "root", label: "灵犀工作室", icon: "briefcase", children: [
    { key: "t1", label: "投放计划", icon: "rocket", children: [
      { key: "t1-1", label: "夏日气泡水", icon: "file" },
      { key: "t1-2", label: "通勤包开箱", icon: "file" }
    ] },
    { key: "t2", label: "素材库", icon: "layers", children: [
      { key: "t2-1", label: "视频素材", icon: "image" },
      { key: "t2-2", label: "图文素材", icon: "file" }
    ] },
    { key: "t3", label: "团队成员", icon: "users" }
  ] }
];
const treeKey = ref("t1-1");
const timelineItems: TimelineItem[] = [
  { title: "计划创建并提交审核", meta: "林夏 · 创建投放计划", time: "09:12", tone: "brand", active: true },
  { title: "素材审核通过", meta: "系统 · 12 个素材全部过审", time: "09:28", tone: "green" },
  { title: "渠道预算确认", meta: "周予 · 确认抖音与小红书预算", time: "09:35", tone: "blue" },
  { title: "开始自动投放", meta: "计划将于 10:00 开始投放", time: "待执行", tone: "gold" }
];
const descItems = [
  { label: "计划编号", value: "PLAN-0241" }, { label: "负责人", value: "林夏" }, { label: "投放渠道", value: "抖音 / 小红书" }, { label: "预算", value: "¥42,000" }, { label: "周期", value: "2025-05-20 至 2025-06-20" }
];
const carouselItems: CarouselItem[] = [
  { key: "s1", title: "柔光渐层 · 组件语言", description: "同一束光、同一条描边、同一种节奏。", icon: "sparkles", background: "var(--grad-art)" },
  { key: "s2", title: "更多页面模板", description: "CRUD、向导、分析报表、日历、画廊与看板。", icon: "layout", background: "linear-gradient(135deg, #2F5F8F, #5568DF)" },
  { key: "s3", title: "KPI 数字与图表同步", description: "折线、圆环与柱状图共享 820ms 缓动。", icon: "chart", background: "linear-gradient(135deg, #B45332, #C47A27)" }
];
const carouselIndex = ref(0);
const cardTab = ref("card-a");
const verticalTab = ref("v1");
const cardTabOptions = [{ value: "card-a", label: "基础设置", icon: "settings" }, { value: "card-b", label: "通知策略", icon: "bell" }, { value: "card-c", label: "成员权限", icon: "shield" }];
const verticalTabOptions = [{ value: "v1", label: "个人资料", icon: "user" }, { value: "v2", label: "账号安全", icon: "shield" }, { value: "v3", label: "外观与主题", icon: "sun" }, { value: "v4", label: "账单与套餐", icon: "card" }];
const editableTab = ref("e1");
const editableTabs = ref([
  { value: "e1", label: "概览", icon: "grid" },
  { value: "e2", label: "素材", icon: "image" },
  { value: "e3", label: "数据", icon: "chart" }
]);
let editableSeed = 4;
function addEditableTab() {
  const value = `e${editableSeed++}`;
  editableTabs.value.push({ value, label: `新标签 ${editableSeed - 1}`, icon: "layers" });
  editableTab.value = value;
}
function removeEditableTab(value: string) {
  const index = editableTabs.value.findIndex((item) => item.value === value);
  if (index < 0 || editableTabs.value.length <= 1) return;
  editableTabs.value.splice(index, 1);
  if (editableTab.value === value) editableTab.value = editableTabs.value[Math.max(0, index - 1)].value;
}
const viewPeriod = ref("day");
const simplePage = ref(2);
const enhancedPage = ref(1);
const pageSizeValue = ref(10);
const verticalSteps = [
  { title: "提交申请", desc: "填写基础信息", state: "done" as const },
  { title: "资料审核", desc: "当前进行中", state: "active" as const },
  { title: "合同签署", desc: "等待完成", state: "todo" as const },
  { title: "开通成功", desc: "完成后自动开通", state: "todo" as const }
];
const modalSizes: Array<{ key: "sm" | "md" | "lg" | "fullscreen"; label: string }> = [
  { key: "sm", label: "小号 Modal" }, { key: "md", label: "默认 Modal" }, { key: "lg", label: "大号 Modal" }, { key: "fullscreen", label: "全屏 Modal" }
];
const sizeModalOpen = ref(false);
const sizeModal = ref<"sm" | "md" | "lg" | "fullscreen">("md");
const drawerPlacement = ref<"right" | "left" | "top" | "bottom">("right");
const placementDrawerOpen = ref(false);
const popconfirmResult = ref("尚未确认");
const patternLinks = [
  { title: "投放管理 CRUD 列表", desc: "筛选、排序、列设置、批量操作与分页", icon: "table", key: "crud" },
  { title: "多步表单向导", desc: "步骤条、校验、草稿与结果页", icon: "layers", key: "wizard" },
  { title: "数据分析报表", desc: "筛选、指标卡、图表与排行", icon: "chart", key: "analytics" },
  { title: "结果与异常页", desc: "成功 / 失败 / 403 / 404 / 500", icon: "alert-circle", key: "result" },
  { title: "通知中心", desc: "未读、搜索、详情与批量已读", icon: "bell", key: "notifications" },
  { title: "发布日历", desc: "月历排期与新建日程", icon: "calendar", key: "calendar" },
  { title: "素材画廊", desc: "网格 / 列表、预览与上传", icon: "image", key: "gallery" },
  { title: "个人与团队", desc: "资料、成员权限、安全与账单", icon: "users", key: "profile" },
  { title: "登录注册与 OTP", desc: "登录 / 注册 / 找回 / 验证码", icon: "lock", key: "auth" },
  { title: "帮助中心与搜索", desc: "文档分类、搜索与 FAQ", icon: "book-open", key: "help" },
  { title: "任务看板", desc: "四列拖拽看板与新建任务", icon: "kanban", key: "kanban" },
  { title: "移动端布局", desc: "TabBar、底部抽屉与移动列表", icon: "smartphone", key: "mobile" }
];
function submitForm() {
  if (!formRef.value?.validate()) { showToast({ title: "请检查表单", message: "完善必填项后再提交。", tone: "gold" }); return; }
  showToast({ title: "表单提交成功", message: `项目「${formModel.name}」已创建。`, tone: "green" });
}
function resetForm() { formRef.value?.clearValidate(); Object.assign(formModel, { name: "", email: "", plan: "team", note: "" }); }
function openNotification() { showNotification({ title: "素材审核通过", message: "「夏日气泡水 · 15s 种草」已通过审核并加入发布队列。", tone: "green" }); showToast({ title: "通知已发送", message: "通知已进入工作区左下角用户弹窗，可前往「页面布局」查看。", tone: "green" }); }
function openCommand() { window.dispatchEvent(new CustomEvent("luma:open-command")); }
function openGalleryPreview(item: GalleryUploadItem) {
  previewImages.splice(0, previewImages.length, { background: item.background || "var(--grad-brand)", title: item.name });
  previewOpen.value = true;
}
const cascaderOptions = [
  { value: "east", label: "华东地区", children: [
    { value: "shanghai", label: "上海市", children: [{ value: "pudong", label: "浦东新区" }, { value: "xuhui", label: "徐汇区" }] },
    { value: "zhejiang", label: "浙江省", children: [{ value: "hangzhou", label: "杭州市" }, { value: "ningbo", label: "宁波市" }] }
  ] },
  { value: "south", label: "华南地区", children: [
    { value: "guangdong", label: "广东省", children: [{ value: "guangzhou", label: "广州市" }, { value: "shenzhen", label: "深圳市" }] },
    { value: "fujian", label: "福建省", children: [{ value: "xiamen", label: "厦门市" }] }
  ] },
  { value: "north", label: "华北地区", children: [
    { value: "beijing", label: "北京市", children: [{ value: "chaoyang", label: "朝阳区" }, { value: "haidian", label: "海淀区" }] }
  ] }
];
const cascaderValue = ref(["east", "zhejiang", "hangzhou"]);
const tourOpen = ref(false);
const tourIndex = ref(0);
const tourSteps: TourStep[] = [
  { title: "表单与选择控件", description: "输入框、文本域、步进器、日期时间、上传、表单校验与各类选择控件已统一归类到表单输入与选择控件。", icon: "edit", target: "#forms" },
  { title: "数据展示与反馈浮层", description: "指标卡、表格、列表、反馈提示、弹层与状态组件按用途归入对应分类，查找更清晰。", icon: "layers", target: "#data" },
  { title: "12 套页面模板", description: "所有高级组件已经组合成 CRUD、向导、分析报表、结果页、通知中心、日历、画廊、设置、认证、帮助中心、看板与移动端模板。", icon: "layout", target: "#patterns" }
];
const countdownTarget = new Date(Date.now() + 3 * 86400000 + 8 * 3600000 + 42 * 60000).toISOString();
const sectionIds = ["buttons", "forms", "selection", "navigation", "data", "feedback", "overlays", "states", "containers", "patterns"];
const activeSection = ref("buttons");
function onScrollSpy() {
  let current = sectionIds[0];
  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 180) current = id;
  }
  activeSection.value = current;
}
onMounted(() => {
  window.addEventListener("scroll", onScrollSpy, { passive: true });
  onScrollSpy();
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScrollSpy));

const otpDemo = ref("");
const calendarMonth = ref("2025-05");
const calendarDate = ref("2025-05-24");
const calendarEvents = [
  { date: "2025-05-06", tone: "brand" }, { date: "2025-05-12", tone: "blue" }, { date: "2025-05-18", tone: "gold" }, { date: "2025-05-24", tone: "pink" }, { date: "2025-05-24", tone: "green" }
];
const filterDemoQuery = ref("");
const filterDemoStatus = ref("all");
const filterDemoStatusOptions = [{ value: "all", label: "全部状态" }, { value: "published", label: "已发布" }, { value: "draft", label: "草稿" }];
const filterDemoColumns = [{ key: "name", label: "计划" }, { key: "status", label: "状态" }];
const filterDemoHidden = ref<string[]>([]);
const kanbanDemoColumns = [
  { key: "todo", title: "待处理", tone: "neutral", icon: "inbox" },
  { key: "doing", title: "进行中", tone: "blue", icon: "clock" },
  { key: "review", title: "待审核", tone: "gold", icon: "eye" },
  { key: "done", title: "已完成", tone: "green", icon: "check-circle" }
];
const kanbanDemoCards = ref([
  { id: 1, column: "todo", title: "主视觉拍摄", desc: "完成 3 套主视觉与细节图。", tag: "素材", tone: "brand", owner: "苏禾", ownerTone: "pink", avatar: "苏", due: "05-26" },
  { id: 2, column: "doing", title: "视频剪辑", desc: "完成 45s 主片与 15s 切片。", tag: "视频", tone: "gold", owner: "周予", ownerTone: "blue", avatar: "周", due: "05-25" },
  { id: 3, column: "review", title: "投放素材审核", desc: "等待品牌方确认。", tag: "审核", tone: "green", owner: "林夏", ownerTone: "brand", avatar: "林", due: "05-24" }
]);
function moveKanban(payload: { card: { id: string | number }; column: string }) {
  const target = kanbanDemoCards.value.find((item) => item.id === payload.card.id);
  if (target) target.column = payload.column;
}
const mediaDemo = ref([
  { id: 1, title: "夏日气泡水 · 主视觉", code: "S-0241", channel: "抖音", ratio: "9:16", tag: "视频", tone: "brand", background: "linear-gradient(135deg, #0F7B84, #3AB8C2)", selected: false, liked: true },
  { id: 2, title: "通勤包里有什么 · 开箱", code: "S-0238", channel: "小红书", ratio: "3:4", tag: "图文", tone: "blue", background: "linear-gradient(135deg, #2F5F8F, #92B5D8)", selected: false, liked: false },
  { id: 3, title: "早八人的早餐 · 场景", code: "S-0235", channel: "视频号", ratio: "16:9", tag: "视频", tone: "gold", background: "linear-gradient(135deg, #C47A27, #E2A044)", selected: false, liked: false }
]);
const compactStepItems = [
  { title: "策略确认", desc: "05.06 完成", state: "done" as const },
  { title: "素材制作", desc: "05.12 完成", state: "done" as const },
  { title: "投放测试", desc: "进行中 · 2 天", state: "active" as const },
  { title: "放量复盘", desc: "06.15 开始", state: "todo" as const }
];
</script>

<template>
  <div>
    <main class="site" id="main">
      <div class="page">
        <section class="page-hero">
          <span class="eyebrow">Components · 组件库</span>
          <h1 class="display display--md">一套会呼吸的<br><span class="text-gradient">组件语言。</span></h1>
          <p class="lead">所有组件共享同一组 Token：同一束光、同一条描边、同一种节奏。下文的<strong>按钮、表单、浮层、表格与上传</strong>均可直接点击体验，全部由 Vue 3 组件驱动。</p>
          <div class="hero-meta">
            <span class="meta-pill"><LumaIcon name="layers" /><b>10</b> 大组件分类</span>
            <span class="meta-pill"><LumaIcon name="box" /><b>70+</b> 组件示例</span>
            <span class="meta-pill"><LumaIcon name="mouse-pointer" /><b>可交互</b> 下拉 / 弹窗 / 抽屉 / 上传</span>
            <span class="meta-pill"><LumaIcon name="palette" /><b>data-tone</b> 一键换色</span>
          </div>
        </section>

        <div class="comp-layout">
          <aside class="docs-rail" data-spy aria-label="组件分类目录">
            <div class="docs-rail__title">组件目录</div>
            <div class="docs-rail__group">
              <a class="docs-rail__link" :class="{ 'is-active': activeSection === 'buttons' }" href="#buttons"><span class="docs-rail__no">01</span>按钮与操作<span class="docs-rail__count">3</span></a>
              <a class="docs-rail__link" :class="{ 'is-active': activeSection === 'forms' }" href="#forms"><span class="docs-rail__no">02</span>表单输入<span class="docs-rail__count">6</span></a>
              <a class="docs-rail__link" :class="{ 'is-active': activeSection === 'selection' }" href="#selection"><span class="docs-rail__no">03</span>选择控件<span class="docs-rail__count">4</span></a>
              <a class="docs-rail__link" :class="{ 'is-active': activeSection === 'navigation' }" href="#navigation"><span class="docs-rail__no">04</span>导航与层级<span class="docs-rail__count">7</span></a>
              <a class="docs-rail__link" :class="{ 'is-active': activeSection === 'data' }" href="#data"><span class="docs-rail__no">05</span>数据展示<span class="docs-rail__count">8</span></a>
              <a class="docs-rail__link" :class="{ 'is-active': activeSection === 'feedback' }" href="#feedback"><span class="docs-rail__no">06</span>反馈提示<span class="docs-rail__count">3</span></a>
              <a class="docs-rail__link" :class="{ 'is-active': activeSection === 'overlays' }" href="#overlays"><span class="docs-rail__no">07</span>浮层与弹窗<span class="docs-rail__count">6</span></a>
              <a class="docs-rail__link" :class="{ 'is-active': activeSection === 'states' }" href="#states"><span class="docs-rail__no">08</span>加载与空态<span class="docs-rail__count">3</span></a>
              <a class="docs-rail__link" :class="{ 'is-active': activeSection === 'containers' }" href="#containers"><span class="docs-rail__no">09</span>容器与卡片<span class="docs-rail__count">2</span></a>
              <a class="docs-rail__link" :class="{ 'is-active': activeSection === 'patterns' }" href="#patterns"><span class="docs-rail__no">10</span>页面模式<span class="docs-rail__count">12</span></a>
            </div>
          </aside>

          <div class="comp-main">

            <section id="buttons" class="comp-section" aria-labelledby="buttons-title">
              <header class="comp-head">
                <div class="comp-head__main">
                  <span class="comp-no">01</span>
                  <div>
                    <h2 id="buttons-title" class="comp-title">按钮与操作 Buttons</h2>
                    <p class="comp-sub">按钮家族、图标按钮、按钮组与分裂菜单，统一 32px 高度、语义变体与焦点反馈。</p>
                  </div>
                </div>
                <span class="comp-count">3 组示例</span>
              </header>
              <div class="demo-grid">
                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">按钮家族</h3>
                      <p class="demo__desc">按语义选择变体：主按钮每屏至多一个，鎏金按钮用于高亮重点，危险按钮只用于不可逆操作。</p>
                    </div>
                    <span class="demo__meta">6 variants · 32px</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo-group">
                      <span class="demo-group__label">语义变体</span>
                      <div class="demo__row">
                        <LumaButton icon="play" data-toast-title="主操作已触发" data-toast-message="这是主按钮的轻提示反馈。" data-toast-tone="brand">主要按钮</LumaButton>
                        <LumaButton variant="outline" icon="edit">描边按钮</LumaButton>
                        <LumaButton variant="ghost">幽灵按钮</LumaButton>
                        <LumaButton variant="gold" icon="sparkles" data-toast-title="重点操作" data-toast-message="鎏金按钮用于需要被一眼看到的关键行动。" data-toast-tone="gold">鎏金按钮</LumaButton>
                        <LumaButton variant="danger" icon="trash">危险按钮</LumaButton>
                        <LumaButton variant="link" icon-right="arrow-right">文字链接</LumaButton>
                      </div>
                    </div>
                    <div class="demo__divider"></div>
                    <div class="demo__grid-2">
                      <div class="demo-group">
                        <span class="demo-group__label">尺寸 · 默认统一 32px</span>
                        <div class="demo__row"><LumaButton>默认 32</LumaButton></div>
                      </div>
                      <div class="demo-group">
                        <span class="demo-group__label">状态</span>
                        <div class="demo__row">
                          <LumaButton :loading="true">加载中</LumaButton>
                          <LumaButton variant="outline" disabled>已禁用</LumaButton>
                          <LumaButton variant="outline" disabled icon="lock">无权限</LumaButton>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">图标按钮与提示</h3>
                      <p class="demo__desc">仅图标按钮必须提供 aria-label；悬停或键盘聚焦可查看 Tooltip。</p>
                    </div>
                    <span class="demo__meta">hover / focus</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__row demo__row--between">
                      <div class="demo__row demo__row--gap-sm">
                        <LumaIconButton icon="search" label="搜索" tooltip="搜索" />
                        <LumaIconButton icon="bell" label="通知" dot tooltip="通知" />
                        <LumaIconButton icon="settings" label="设置" surface tooltip="设置" />
                        <LumaIconButton icon="more-horizontal" label="更多" tooltip="更多" />
                      </div>
                      <LumaIconButton icon="plus" label="新增" surface />
                    </div>
                    <div class="demo__row demo__row--gap-sm" style="margin-top:12px">
                      <LumaIconButton icon="star" label="收藏" tooltip="收藏" />
                      <LumaIconButton icon="heart" label="喜欢" tooltip="喜欢" />
                      <LumaIconButton icon="send" label="发送" tooltip="发送" />
                      <LumaIconButton icon="link" label="复制链接" tooltip="复制链接" />
                      <span class="demo__note">悬停任意图标查看提示</span>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">按钮组与分裂菜单</h3>
                      <p class="demo__desc">按钮组用于互斥的轻量切换；分裂按钮把「主操作」与「更多格式」拆开。</p>
                    </div>
                    <span class="demo__meta">dropdown</span>
                  </header>
                  <div class="demo__stage">
                    <div class="card" style="padding:16px;border-radius:16px">
                      <span class="field__label">组合操作</span>
                      <div class="demo__row" style="margin-top:8px">
                        <div class="btn-group" role="group" aria-label="视图切换">
                          <LumaButton variant="outline" :pressed="viewPeriod === 'day'" @click="viewPeriod = 'day'">日</LumaButton>
                          <LumaButton variant="outline" :pressed="viewPeriod === 'week'" @click="viewPeriod = 'week'">周</LumaButton>
                          <LumaButton variant="outline" :pressed="viewPeriod === 'month'" @click="viewPeriod = 'month'">月</LumaButton>
                        </div>
                        <LumaSplitButton label="导出" icon="download" aria-label="更多导出格式" @primary="toast('已开始导出', '正在生成当前视图的 CSV 文件。', 'green')">
                          <template #default="{ close }">
                            <button class="menu__item" type="button" @click="close(); toast('已导出 CSV', '当前视图已导出为 CSV 文件。', 'green')"><LumaIcon name="file" />导出 CSV</button>
                            <button class="menu__item" type="button" @click="close(); toast('已导出 Excel', '当前视图已导出为 XLSX 文件。', 'green')"><LumaIcon name="table" />导出 Excel</button>
                            <div class="menu__sep"></div>
                            <button class="menu__item" type="button" @click="close(); toast('已复制链接', '分享链接已复制到剪贴板。', 'brand')"><LumaIcon name="link" />复制分享链接</button>
                          </template>
                        </LumaSplitButton>
                      </div>
                      <span class="field__label" style="margin-top:14px">全宽按钮</span>
                      <LumaButton variant="outline" block icon="plus" style="margin-top:8px" data-toast-title="邀请已复制" data-toast-message="把链接发给队友即可加入工作区。" data-toast-tone="brand">邀请成员加入工作区</LumaButton>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section id="forms" class="comp-section" aria-labelledby="forms-title">
              <header class="comp-head">
                <div class="comp-head__main">
                  <span class="comp-no">02</span>
                  <div>
                    <h2 id="forms-title" class="comp-title">表单输入 Form</h2>
                    <p class="comp-sub">输入框、文本域、步进器、数字输入、日期时间与上传等录入组件集中管理，标签在上、提示在下。</p>
                  </div>
                </div>
                <span class="comp-count">7 组示例</span>
              </header>
              <div class="demo-grid">
                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">输入框与字段</h3>
                      <p class="demo__desc">覆盖前置图标、前后缀、密码可见性、校验态、禁用态与全局搜索。</p>
                    </div>
                    <span class="demo__meta">8 states</span>
                  </header>
                  <div class="demo__stage">
                    <div class="field-grid">
                      <div class="field">
                        <label class="field__label" for="f-name"><span class="field__label-text">素材名称<span class="field__req">*</span></span><span class="field__optional">必填</span></label>
                        <LumaInput id="f-name" v-model="formName" placeholder="例如：夏日气泡水 · 15s 种草" />
                        <span class="field__hint">支持中英文与数字，最多 30 个字符。</span>
                      </div>
                      <div class="field">
                        <label class="field__label" for="f-workspace">工作区域名</label>
                        <div class="input-group">
                          <span class="input-addon">https://</span>
                          <input id="f-workspace" v-model="workspace" class="input" type="text" aria-label="工作区域名">
                          <span class="input-addon">.luma.app</span>
                        </div>
                        <span class="field__hint">修改后旧链接将保留 30 天跳转。</span>
                      </div>
                      <div class="field">
                        <label class="field__label" for="f-password">访问口令</label>
                        <LumaInput id="f-password" v-model="password" password leading-icon="lock" />
                        <span class="field__hint">点击右侧图标显示或隐藏口令。</span>
                      </div>
                      <div class="field">
                        <label class="field__label" for="f-email">邮箱地址</label>
                        <LumaInput id="f-email" v-model="email" type="email" invalid trailing-icon="alert-circle" />
                        <span class="field__hint field__hint--error"><LumaIcon name="alert-circle" />邮箱格式不完整，请检查后重试。</span>
                      </div>
                      <div class="field">
                        <label class="field__label" for="f-phone">已绑定手机</label>
                        <LumaInput id="f-phone" v-model="phone" valid trailing-icon="check-circle" />
                        <span class="field__hint field__hint--success"><LumaIcon name="check-circle" />验证通过，可用于登录与安全验证。</span>
                      </div>
                      <div class="field">
                        <label class="field__label" for="f-id">成员编号</label>
                        <LumaInput id="f-id" v-model="memberId" disabled />
                        <span class="field__hint">由系统自动生成，不可修改。</span>
                      </div>
                      <div class="field">
                        <span class="field__label">全局搜索</span>
                        <LumaSearchInput v-model="searchValue" placeholder="搜索素材、计划或成员…" shortcut="⌘K" @shortcut="openCommand" />
                        <span class="field__hint">支持名称、标签与编号，⌘K 打开命令面板。</span>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">文本域、步进器与数字输入</h3>
                      <p class="demo__desc">文本域带实时字数统计；步进器与数字输入支持直接输入、边界约束与前后缀。</p>
                    </div>
                    <span class="demo__meta">interactive</span>
                  </header>
                  <div class="demo__stage">
                    <div class="field">
                      <div class="field__label">
                        <label class="field__label-text" for="brief-demo">投放备注<span class="field__optional">可选</span></label>
                        <span class="field__count">{{ textarea.length }} / 180</span>
                      </div>
                      <textarea id="brief-demo" v-model="textarea" class="input textarea" maxlength="180" placeholder="补充目标人群、卖点或排期注意事项…"></textarea>
                      <span class="field__hint"><LumaIcon name="info" />仅团队成员可见，保存后自动同步到发布计划。</span>
                    </div>
                    <div class="demo__grid-2">
                      <div class="field">
                        <span class="field__label">单次预算</span>
                        <LumaStepper v-model="budget" :min="0" :max="200" aria-label="单次预算" />
                        <span class="field__hint">单位：千元 · 支持直接输入</span>
                      </div>
                      <div class="field">
                        <span class="field__label">预算数字输入</span>
                        <LumaNumberInput v-model="numberValue" :min="0" :max="500" :step="5" suffix="千元" aria-label="预算数字输入" />
                        <span class="field__hint">支持步进、边界与前后缀。</span>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">日期与时间 Date &amp; Time</h3>
                      <p class="demo__desc">覆盖单日期、日期范围、单时间、开始–结束时间与日期时间组合；日期区间支持快捷预设，时间选择实时计算时长。</p>
                    </div>
                    <span class="demo__meta">date · time · range · datetime</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__grid-2">
                      <div class="field">
                        <span class="field__label">活动周期 · 开始 / 结束</span>
                        <LumaDateRange v-model="dateRange" aria-label="活动周期" />
                        <span class="field__hint">点击日期选择开始与结束，支持快捷预设。</span>
                      </div>
                      <div class="field">
                        <span class="field__label">单个时间</span>
                        <LumaTimePicker v-model="singleTime" aria-label="选择时间" />
                        <span class="field__hint">每 30 分钟一个可选时段，支持 08:00–20:00。</span>
                      </div>
                    </div>
                    <div class="demo__divider"></div>
                    <div class="demo__grid-2">
                      <div class="field">
                        <span class="field__label">日期选择</span>
                        <LumaDatePicker v-model="singleDate" clearable aria-label="日期选择" />
                        <span class="field__hint">支持最小 / 最大日期与清除。</span>
                      </div>
                      <div class="field">
                        <span class="field__label">日期 + 时间</span>
                        <LumaDateTimePicker v-model="dateTimeValue" aria-label="日期时间" />
                        <span class="field__hint">当前：{{ dateTimeValue.date }} {{ dateTimeValue.time }}</span>
                      </div>
                    </div>
                    <div class="demo__divider"></div>
                    <LumaTimeRange v-model="timeRange" label="开始–结束时间" />
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">文件上传 Upload</h3>
                      <p class="demo__desc">统一文件类型标识与状态语言，覆盖拖拽上传、行内附件、图片素材与上传队列四种场景。</p>
                    </div>
                    <span class="demo__meta">dropzone · inline · image · queue</span>
                  </header>
                  <div class="demo__stage">
                    <div class="upload-showcase">
                      <div class="upload-showcase__item upload-showcase__item--wide">
                        <div class="upload-showcase__head">
                          <div class="upload-showcase__title"><span class="upload-showcase__no">01</span><b>拖拽上传</b><em>Dropzone</em></div>
                          <span>点击选择或拖入文件</span>
                        </div>
                        <LumaUploadDropzone v-model="dropFiles" />
                      </div>
                      <div class="upload-showcase__item">
                        <div class="upload-showcase__head">
                          <div class="upload-showcase__title"><span class="upload-showcase__no">02</span><b>行内附件</b><em>Inline</em></div>
                          <span>紧凑表单</span>
                        </div>
                        <LumaUploadInline v-model="inlineFiles" />
                      </div>
                      <div class="upload-showcase__item">
                        <div class="upload-showcase__head">
                          <div class="upload-showcase__title"><span class="upload-showcase__no">03</span><b>图片素材</b><em>Avatar &amp; Cover</em></div>
                          <span>点击 / 拖入替换</span>
                        </div>
                        <div class="upload-showcase__images">
                          <LumaAvatarUpload v-model="avatarUrl" label="个人头像" />
                          <div class="upload-showcase__hr"></div>
                          <LumaAvatarUpload v-model="coverUrl" label="活动封面图" shape="cover" hint="建议 16:9，PNG / JPG，≤ 5 MB" />
                        </div>
                      </div>
                      <div class="upload-showcase__item upload-showcase__item--wide">
                        <div class="upload-showcase__head">
                          <div class="upload-showcase__title"><span class="upload-showcase__no">04</span><b>上传队列</b><em>Queue</em></div>
                          <span>进度 / 完成 / 失败重试</span>
                        </div>
                        <LumaUploadQueue :initial="queueInitial" />
                      </div>
                    </div>
                    <p class="demo__note">文件仅保存在浏览器内存中，用于演示选择、拖入、进度、完成与重试交互，不会真正上传。</p>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head"><div><h3 class="demo__title">图片墙上传 Upload Gallery</h3><p class="demo__desc">支持拖拽或选择多图上传、进度展示、失败重试、移除、悬停预览与数量限制。</p></div><span class="demo__meta">gallery upload</span></header>
                  <div class="demo__stage">
                    <LumaUploadGallery v-model="galleryItems" :max="8" @preview="openGalleryPreview" />
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head"><div><h3 class="demo__title">表单校验 Form</h3><p class="demo__desc">通过 LumaForm + LumaFormItem 统一注册规则，提交时一次性校验并展示错误提示。</p></div><span class="demo__meta">validation</span></header>
                  <div class="demo__stage">
                    <LumaForm ref="formRef" :model="formModel" :rules="formRules" aria-label="创建项目表单" @submit="submitForm">
                      <LumaFormItem prop="name" label="项目名称" required hint="2–20 个字符">
                        <LumaInput v-model="formModel.name" placeholder="例如：夏日气泡水推广" clearable :maxlength="20" show-count />
                      </LumaFormItem>
                      <LumaFormItem prop="email" label="负责人邮箱" required>
                        <LumaInput v-model="formModel.email" type="email" leading-icon="mail" placeholder="name@company.com" />
                      </LumaFormItem>
                      <LumaFormItem prop="plan" label="套餐">
                        <LumaSelect v-model="formModel.plan" :options="[{ value: 'team', label: '团队版', icon: 'users' }, { value: 'enterprise', label: '企业版', icon: 'shield' }, { value: 'free', label: '基础版', icon: 'box' }]" aria-label="套餐" />
                      </LumaFormItem>
                      <LumaFormItem prop="note" label="备注" optional>
                        <LumaTextarea v-model="formModel.note" placeholder="补充项目背景或协作说明…" :rows="2" />
                      </LumaFormItem>
                      <div class="tpl-form-actions"><LumaButton variant="ghost" @click="resetForm">重置</LumaButton><LumaButton icon="check" @click="submitForm">提交表单</LumaButton></div>
                    </LumaForm>
                    <p class="demo__note" style="margin-top:10px">当前模型：{{ formModel.name || "—" }} · {{ formModel.email || "—" }} · {{ formModel.plan }}</p>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div><h3 class="demo__title">验证码输入 OTP Input</h3><p class="demo__desc">6 位验证码分格输入，支持自动跳格、退格、方向键与粘贴，用于登录与安全验证场景。</p></div>
                    <span class="demo__meta">otp / verification</span>
                  </header>
                  <div class="demo__stage">
                    <LumaOtpInput v-model="otpDemo" :length="6" label="验证码" />
                    <p class="demo__note" style="margin-top:10px">当前输入：{{ otpDemo || "—" }}</p>
                  </div>
                </article>
              </div>
            </section>

            <section id="selection" class="comp-section" aria-labelledby="selection-title">
              <header class="comp-head">
                <div class="comp-head__main">
                  <span class="comp-no">03</span>
                  <div>
                    <h2 id="selection-title" class="comp-title">选择控件 Selection</h2>
                    <p class="comp-sub">复选框、单选框、开关、下拉、自动完成、级联、多选、穿梭框、分段、滑块与颜色统一归入选择控件。</p>
                  </div>
                </div>
                <span class="comp-count">5 组示例</span>
              </header>
              <div class="demo-grid">
                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">复选框、单选框与开关</h3>
                      <p class="demo__desc">选中态统一使用品牌渐变与柔光描边；半选、禁用与说明文案均有完整样式。</p>
                    </div>
                    <span class="demo__meta">check / radio / switch</span>
                  </header>
                  <div class="demo__stage">
                    <div class="choice-panels">
                      <div class="choice-panel">
                        <h4>复选框 Checkbox</h4>
                        <div class="check-stack">
                          <LumaCheckbox v-model="checkA">自动同步数据</LumaCheckbox>
                          <LumaCheckbox v-model="checkB">发布后发送邮件通知</LumaCheckbox>
                          <LumaCheckbox v-model="checkC">生成周报摘要<small>每周一 09:00 汇总上周表现</small></LumaCheckbox>
                          <LumaCheckbox v-model="checkIndeterminate" :indeterminate="true">部分素材已选（半选）</LumaCheckbox>
                          <LumaCheckbox :model-value="true" disabled>已锁定系统字段</LumaCheckbox>
                        </div>
                      </div>
                      <div class="choice-panel choice-panel--divide">
                        <h4>单选框 Radio</h4>
                        <LumaRadioGroup v-model="radioPace" :options="radioOptions" name="pace" aria-label="投放节奏" />
                      </div>
                      <div class="choice-panel choice-panel--divide">
                        <h4>开关 Switch</h4>
                        <div class="switch-row">
                          <div><div class="switch-row__title">自动发布</div><div class="switch-row__desc">审核通过后按计划时间发布</div></div>
                          <LumaSwitch v-model="switches.auto" label="自动发布" />
                        </div>
                        <div class="switch-row">
                          <div><div class="switch-row__title">数据回传</div><div class="switch-row__desc">每 30 分钟同步一次成交数据</div></div>
                          <LumaSwitch v-model="switches.sync" label="数据回传" />
                        </div>
                        <div class="switch-row">
                          <div><div class="switch-row__title">仅工作日运行</div><div class="switch-row__desc">周末暂停自动发布</div></div>
                          <LumaSwitch v-model="switches.weekday" label="仅工作日运行" />
                        </div>
                        <div class="switch-row">
                          <div><div class="switch-row__title">预算熔断</div><div class="switch-row__desc">消耗超限时自动暂停</div></div>
                          <LumaSwitch v-model="switches.locked" label="预算熔断" disabled />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">下拉选择、自动完成与级联</h3>
                      <p class="demo__desc">下拉选择、自动完成与级联选择统一在同一分类，覆盖单值、搜索建议与多级联动。</p>
                    </div>
                    <span class="demo__meta">select / autocomplete / cascader</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__grid-2">
                      <div class="field">
                        <span class="field__label">投放区域（下拉选择）</span>
                        <LumaSelect v-model="region" :options="regionOptions" aria-label="投放区域" />
                        <span class="field__hint">支持图标选项与下拉对齐。</span>
                      </div>
                      <div class="field">
                        <span class="field__label">自动完成</span>
                        <LumaAutoComplete v-model="autoValue" :options="autoOptions" placeholder="输入「夏日」试试…" aria-label="自动完成" />
                        <span class="field__hint">当前值：{{ autoValue || "—" }}</span>
                      </div>
                      <div class="field" style="grid-column:1 / -1">
                        <span class="field__label">所在地区（级联选择）</span>
                        <LumaCascader v-model="cascaderValue" :options="cascaderOptions" aria-label="所在地区" />
                        <span class="field__hint">当前：{{ cascaderValue.join(" / ") }}</span>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head"><div><h3 class="demo__title">多选与穿梭框 MultiSelect &amp; Transfer</h3><p class="demo__desc">MultiSelect 支持搜索与多选；Transfer 支持搜索、跨列移动与已选计数。</p></div><span class="demo__meta">multi-select / transfer</span></header>
                  <div class="demo__stage">
                    <div class="demo__grid-2" style="grid-template-columns:1fr">
                      <div class="field"><span class="field__label">投放渠道（多选）</span><LumaMultiSelect v-model="multiValue" :options="multiOptions" aria-label="投放渠道" /><span class="field__hint">已选 {{ multiValue.length }} 项：{{ multiValue.join("、") || "—" }}</span></div>
                    </div>
                    <div class="demo__divider"></div>
                    <LumaTransfer v-model="transferValue" :data="transferData" :titles="['可选渠道', '已选渠道']" />
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">分段、滑块与颜色</h3>
                      <p class="demo__desc">分段控制用于 2–5 个互斥选项；单滑块与双滑块实时显示数值；颜色选择提供预设色与自定义色值。</p>
                    </div>
                    <span class="demo__meta">segmented / slider / color</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo-group">
                      <span class="demo-group__label">时间范围 · 点击切换</span>
                      <div class="demo__row demo__row--between">
                        <LumaSegmented v-model="segmentRange" :options="segmentOptions" aria-label="时间范围" />
                        <span class="demo__note">当前：<b style="color:var(--brand-deep)">{{ segmentRange === "7d" ? "近 7 天" : segmentRange === "30d" ? "近 30 天" : "近 90 天" }}</b></span>
                      </div>
                    </div>
                    <div class="demo-group">
                      <span class="demo-group__label">视图密度</span>
                      <LumaSegmented v-model="density" :options="densityOptions" aria-label="视图密度" />
                    </div>
                    <div class="demo__divider"></div>
                    <div class="demo-group">
                      <div class="field__label"><span>柔光强度</span><span class="field__count">实时预览</span></div>
                      <LumaSlider v-model="glow" aria-label="柔光强度" />
                    </div>
                    <div class="demo-group">
                      <div class="field__label"><span>预算分配</span><span class="field__count">单位：%</span></div>
                      <LumaSlider v-model="budget" tone="gold" aria-label="预算分配" />
                    </div>

                    <div class="demo__divider"></div>
                    <div class="demo__group">
                      <div class="field">
                        <span class="field__label">预算区间</span>
                        <LumaRangeSlider v-model="rangePair" :min="0" :max="100" suffix="%" aria-label="预算区间" />
                        <span class="field__hint">双滑块用于区间范围选择，点击轨道可平滑移动到目标位置。</span>
                      </div>
                    </div>
                    <div class="demo__divider"></div>
                    <div class="demo__group">
                      <span class="demo-group__label">颜色选择</span>
                      <LumaColorPicker v-model="colorValue" aria-label="颜色选择" />
                      <span class="field__hint">当前色值：{{ colorValue }}</span>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div><h3 class="demo__title">月历 Calendar</h3><p class="demo__desc">通用月历网格，支持月份、今日、选中日期与事件标记，供日期组件与排期页面复用。</p></div>
                    <span class="demo__meta">calendar / month</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__grid-2" style="align-items:start">
                      <div class="field"><LumaInput v-model="calendarMonth" placeholder="YYYY-MM" aria-label="月份" /></div>
                      <div class="field"><LumaInput v-model="calendarDate" placeholder="YYYY-MM-DD" aria-label="选中日期" /></div>
                    </div>
                    <div style="margin-top:12px;max-width:420px">
                      <LumaCalendar v-model="calendarDate" :month="calendarMonth" :events="calendarEvents" today="2025-05-24" />
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section id="navigation" class="comp-section" aria-labelledby="navigation-title">
              <header class="comp-head">
                <div class="comp-head__main">
                  <span class="comp-no">04</span>
                  <div>
                    <h2 id="navigation-title" class="comp-title">导航与层级 Navigation</h2>
                    <p class="comp-sub">标签页、面包屑、步骤条、分页、侧边菜单与折叠面板，统一层级、激活态与键盘操作。</p>
                  </div>
                </div>
                <span class="comp-count">7 组示例</span>
              </header>
              <div class="demo-grid">
                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">下划线标签页</h3>
                      <p class="demo__desc">当前标签使用品牌渐变文字与滑动下划线；支持 ← → 方向键切换。</p>
                    </div>
                    <span class="demo__meta">tabs</span>
                  </header>
                  <div class="demo__stage">
                    <LumaTabs v-model="activeNavTab" :options="navTabs" aria-label="项目详情" />
                    <div class="tab-panel" style="margin-top:14px">
                      <template v-if="activeNavTab === 'overview'">
                        <p class="demo__note">概览面板：成交趋势稳步回升，投产比高出均值 12%。</p>
                      </template>
                      <template v-else-if="activeNavTab === 'assets'">
                        <p class="demo__note">素材面板：共 12 个素材，其中 9 个已过审。</p>
                      </template>
                      <template v-else-if="activeNavTab === 'activity'">
                        <p class="demo__note">动态面板：3 条新动态，最近一条来自周予。</p>
                      </template>
                      <template v-else>
                        <p class="demo__note">设置面板：可以调整项目名称、可见范围与通知策略。</p>
                      </template>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">胶囊标签页</h3>
                      <p class="demo__desc">与分段控制共用同一套轨道、圆角与滑动指示块；语义上用于切换内容面板。</p>
                    </div>
                    <span class="demo__meta">pill tabs</span>
                  </header>
                  <div class="demo__stage">
                    <LumaTabs v-model="activePillTab" :options="pillTabs" variant="pill" aria-label="素材类型" />
                    <div class="demo__row" style="margin-top:14px">
                      <LumaBadge tone="brand" dot>当前筛选：{{ activePillTab === "all" ? "全部" : activePillTab === "video" ? "视频" : "图文" }}</LumaBadge>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">标签页变体 Tabs Variants</h3>
                      <p class="demo__desc">卡片式、垂直式与可关闭 / 可新增标签页，覆盖不同层级与内容组织方式。</p>
                    </div>
                    <span class="demo__meta">card / vertical / editable</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__grid-2">
                      <div class="demo-group">
                        <span class="demo-group__label">卡片式标签页</span>
                        <LumaTabs v-model="cardTab" :options="cardTabOptions" variant="card" aria-label="卡片式标签页" />
                        <p class="demo__note" style="margin-top:10px">当前面板：{{ cardTab }}</p>
                        <span class="demo-group__label" style="margin-top:14px">垂直标签页</span>
                        <div style="display:flex;gap:14px;margin-top:4px"><LumaTabs v-model="verticalTab" :options="verticalTabOptions" variant="vertical" aria-label="垂直标签页" /><p class="demo__note" style="padding-top:6px">当前：{{ verticalTabOptions.find((item) => item.value === verticalTab)?.label }}</p></div>
                        <span class="demo-group__label" style="margin-top:14px">可关闭 / 可新增标签页</span>
                        <LumaTabs v-model="editableTab" :options="editableTabs" closable addable aria-label="可编辑标签页" @close="removeEditableTab" @add="addEditableTab" />
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">面包屑与步骤条</h3>
                      <p class="demo__desc">当前页用加粗墨色标识，不使用链接样式；面包屑与步骤条共享一致的层次语言。</p>
                    </div>
                    <span class="demo__meta">breadcrumbs / steps</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo-group">
                      <span class="demo-group__label">面包屑 Breadcrumbs</span>
                      <LumaBreadcrumbs :items="breadcrumbItems" />
                      <p class="demo__note" style="margin-top:10px">当前页用加粗墨色标识，不使用链接样式；上级页面保持可点击。</p>
                    </div>
                    <div class="demo__divider"></div>
                    <LumaSteps :steps="stepItems" clickable aria-label="投放计划进度（可点击）" @step-click="selectStep" />
                    <div class="demo-divider"></div>
                    <span class="demo-group__label">紧凑步骤条 Compact</span>
                    <LumaSteps compact :steps="compactStepItems" aria-label="紧凑步骤条" />
                  </div>
                </article>

                                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">垂直步骤条</h3>
                      <p class="demo__desc">垂直步骤条用于长流程与侧栏流程说明，连接线、圆点与状态保持一致。</p>
                    </div>
                    <span class="demo__meta">steps vertical</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo-group">
                      <span class="demo-group__label">垂直步骤条</span>
                      <LumaSteps :steps="verticalSteps" orientation="vertical" aria-label="垂直步骤条" />
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">分页 Pagination</h3>
                      <p class="demo__desc">简洁分页与完整分页独立整行展示，支持每页条数、跳页与右侧对齐，不换行。</p>
                    </div>
                    <span class="demo__meta">pagination</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo-group">
                      <span class="demo-group__label">简洁分页与每页条数（浮层快速跳转 · 右侧）</span>
                      <div class="demo__col">
                        <LumaPagination v-model="simplePage" :total="12" simple aria-label="简洁分页" />
                        <LumaPagination v-model="enhancedPage" v-model:page-size="pageSizeValue" :total="12" :page-sizes="[10, 20, 50]" show-size-changer show-jumper show-total :total-items="121" aria-label="完整分页增强" />
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head"><div><h3 class="demo__title">Menu 与 Collapse</h3><p class="demo__desc">分组、子菜单、禁用项的侧边菜单与可折叠面板。</p></div><span class="demo__meta">menu / collapse</span></header>
                  <div class="demo__stage">
                    <div class="demo__grid-2">
                      <div class="card luma-menu-demo" style="padding:10px 8px;border-radius:18px"><LumaMenu v-model="activeMenuKey" :groups="menuGroups" aria-label="示例菜单" /><p class="demo__note luma-menu-demo__current"><span>当前</span><b>{{ activeMenuKey }}</b></p></div>
                      <LumaCollapse v-model="collapseKeys" :items="collapseItems" bordered />
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section id="data" class="comp-section" aria-labelledby="data-title">
              <header class="comp-head">
                <div class="comp-head__main">
                  <span class="comp-no">05</span>
                  <div>
                    <h2 id="data-title" class="comp-title">数据展示 Data</h2>
                    <p class="comp-sub">指标卡、数据表格、列表、徽章标签、树形与描述列表、轮播、统计数值与倒计时。</p>
                  </div>
                </div>
                <span class="comp-count">9 组示例</span>
              </header>
              <div class="demo-grid">
                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">指标卡 KPI</h3>
                      <p class="demo__desc">六种语义色相、配色图标徽章与 740 字重数值；进入视口时数字从中间值计数到终值。</p>
                    </div>
                    <span class="demo__meta">6 tones</span>
                  </header>
                  <div class="demo__stage">
                    <div class="kpi-grid kpi-grid--6">
                      <LumaKpiCard
                        v-for="item in kpis"
                        :key="item.label"
                        :tone="item.tone"
                        :label="item.label"
                        :value="item.value"
                        :note="item.note"
                        :icon="item.icon"
                        :delta="item.delta"
                        :delta-icon="item.deltaIcon"
                        :delta-tone="item.deltaTone"
                        :highlight="item.highlight"
                      />
                    </div>
                    <div class="demo__row demo__row--between" style="margin-top:12px">
                      <p class="demo__note">数值 21–25px、字重 740，注释最多两行；悬停时卡片轻微上浮 2px。</p>
                      <div class="demo__row demo__row--gap-sm">
                        <LumaBadge tone="gold" icon="sparkles">金色高亮核心指标</LumaBadge>
                        <LumaBadge tone="brand" dot>6 种语义色相</LumaBadge>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">扩展指标卡</h3>
                      <p class="demo__desc">迷你趋势图、圆环进度与柱状分布会与数字同步动效；点击右侧按钮可重播。</p>
                    </div>
                    <div class="demo__row demo__row--gap-sm">
                      <LumaButton variant="outline" icon="refresh" @click="replayKpi">重播动效</LumaButton>
                      <span class="demo__meta">spark / ring / bars</span>
                    </div>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__grid-3">
                      <LumaKpiExt
                        ref="extSpark"
                        kind="spark"
                        tone="blue"
                        label="近 7 天净成交"
                        value="¥36,820"
                        sub="+12.4%"
                        icon="trending-up"
                        bottom-left="较上周 +¥4,062"
                        delta="12.4%"
                      />
                      <LumaKpiExt
                        ref="extRing"
                        kind="ring"
                        tone="green"
                        label="目标完成度"
                        icon="check-circle"
                        :percent="82"
                        ring-small="完成度"
                        copy-current="69"
                        copy-total="84"
                        copy-desc="距离本周目标还差 15 条，按当前节奏预计周五达成。"
                        bottom-left="今日已发布 84 条"
                      >
                        <template #bottom-right>
                          <LumaBadge tone="green" dot>达标</LumaBadge>
                        </template>
                      </LumaKpiExt>
                      <LumaKpiExt
                        ref="extBars"
                        kind="bars"
                        tone="gold"
                        label="预算使用"
                        value="72%"
                        sub="剩余 ¥8.4k"
                        icon="wallet"
                        bottom-left="按日匀速消耗"
                        bottom-right="日均 ¥2.8k"
                      />
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">数据表格</h3>
                      <p class="demo__desc">筛选栏、列设置、排序、展开行与底部分页均与 CRUD 参考表一致，支持全选 / 半选与实时搜索。</p>
                    </div>
                    <span class="demo__meta">filter / select / sort / pagination</span>
                  </header>
                  <div class="demo__stage demo__stage--flush dt-demo-stage">
                    <section class="card tpl-crud-card dt-demo-card">
                      <div class="tpl-crud-filter">
                        <div class="tpl-filter-grid">
                          <div class="field">
                            <LumaSearchInput v-model="tableSearch" placeholder="搜索素材…" aria-label="搜索素材" />
                          </div>
                          <div class="field">
                            <LumaSelect v-model="tableStatus" :options="tableStatusOptions" aria-label="投放状态" />
                          </div>
                          <div class="field">
                            <LumaSelect v-model="tablePlatform" :options="tablePlatformOptions" aria-label="投放平台" />
                          </div>
                          <div class="field">
                            <LumaDateRange v-model="tableDateRange" aria-label="投放周期" />
                          </div>
                          <div class="tpl-filter-actions">
                            <LumaButton icon="filter" @click="applyTableFilters">查询</LumaButton>
                            <LumaButton variant="ghost" @click="resetTableFilters">重置</LumaButton>
                            <span class="tpl-filter-actions__divider" aria-hidden="true"></span>
                            <div ref="tableColMenu" v-click-outside="() => (tableColMenuOpen = false)" class="dropdown dropdown--end luma-table-cols" :class="{ 'is-open': tableColMenuOpen }">
                              <LumaIconButton icon="sliders" label="列设置" tooltip="列设置" surface :aria-expanded="tableColMenuOpen ? 'true' : 'false'" @click="tableColMenuOpen = !tableColMenuOpen" />
                              <div v-show="tableColMenuOpen" class="menu menu--sm luma-table-cols__menu" role="menu">
                                <div class="menu__label">显示列</div>
                                <label v-for="column in tableColumns" :key="column.key" class="luma-table-cols__item">
                                  <input type="checkbox" :checked="!tableHidden.includes(column.key)" @change="toggleTableColumn(column.key)">
                                  <span>{{ column.label }}</span>
                                </label>
                              </div>
                            </div>
                            <LumaIconButton icon="refresh" label="刷新数据" tooltip="刷新数据" surface :disabled="tableLoading" @click="refreshTableData" />
                          </div>
                        </div>
                      </div>
                      <LumaDataTable v-model:page-size="tablePageSize" :columns="tableColumns" :rows="tableRowsFiltered" :show-header="false" :hidden-column-keys="tableHidden" :searchable="false" :search-value="tableSearch" :search-keys="['name', 'code', 'platform', 'owner', 'status', 'hidden']" :page-sizes="[5, 10, 20]" :loading="tableLoading" sortable expandable show-page-size @selection-change="tableSelected = $event">
                      <template #cell-name="{ row }">
                        <div class="cell-main">
                          <span class="thumb" :data-tone="row.thumbTone"><LumaIcon :name="String(row.thumbIcon)" /></span>
                          <div><span class="cell-title">{{ row.name }}</span><span class="cell-sub">{{ row.code }} · {{ row.status === "草稿" ? "草稿" : "视频" }}</span></div>
                        </div>
                      </template>
                      <template #cell-platform="{ row }"><span class="tag">{{ row.platform }}</span></template>
                      <template #cell-status="{ row }"><LumaBadge :tone="String(row.statusTone)" dot>{{ row.status }}</LumaBadge></template>
                      <template #cell-cost="{ row }"><span class="cell-num">{{ row.cost }}</span></template>
                      <template #cell-roi="{ row }"><span class="cell-num" style="color:var(--brand-deep);font-weight:650">{{ row.roi }}</span></template>
                      <template #cell-owner="{ row }">
                        <span class="owner-cell"><LumaAvatar :name="String(row.ownerName)" :tone="String(row.ownerTone)" size="sm" />{{ row.owner }}</span>
                      </template>
                      <template #cell-action>
                        <LumaIconButton icon="more-horizontal" label="更多操作" />
                      </template>
                      <template #expand="{ row }">
                        <div class="tpl-expand-row">
                          <div class="tpl-expand-item"><span>素材编号</span><b>{{ row.code }}</b></div>
                          <div class="tpl-expand-item"><span>投放平台</span><b>{{ row.platform }}</b></div>
                          <div class="tpl-expand-item"><span>发布日期</span><b>{{ row.date }}</b></div>
                          <div class="tpl-expand-item"><span>当前状态</span><b>{{ row.status }}</b></div>
                          <div class="tpl-expand-item"><span>负责人</span><b>{{ row.owner }}</b></div>
                          <div class="tpl-expand-item"><span>消耗 / ROI</span><b>{{ row.cost }} · {{ row.roi }}</b></div>
                        </div>
                      </template>
                      </LumaDataTable>
                    </section>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">列表 List</h3>
                      <p class="demo__desc">列表承载团队成员等对象信息，统一使用头像、徽章与三级文字层次。</p>
                    </div>
                    <span class="demo__meta">list</span>
                  </header>
                  <div class="demo__stage">
                    <div class="card" style="padding:16px;border-radius:16px">
                      <div class="card__head" style="margin-bottom:12px">
                        <div>
                          <div class="card__title"><LumaIcon name="users" />团队成员</div>
                          <p class="card__desc">灵犀工作室 · 6 人协作中</p>
                        </div>
                        <LumaButton variant="outline" icon="plus" data-toast-title="邀请链接已复制" data-toast-message="把链接发给队友即可加入工作区。" data-toast-tone="brand">邀请</LumaButton>
                      </div>
                      <div class="list">
                        <div class="list-item">
                          <LumaAvatar name="林" tone="brand" solid />
                          <div class="list-item__body">
                            <div class="list-item__title"><span>林夏</span><span class="badge badge--outline" data-tone="brand">管理员</span></div>
                            <div class="list-item__desc">投放策略 · linxia@luma.app</div>
                          </div>
                          <span class="list-item__meta">在线</span>
                        </div>
                        <div class="list-item">
                          <LumaAvatar name="周" tone="blue" />
                          <div class="list-item__body">
                            <div class="list-item__title"><span>周予</span><span class="badge badge--outline" data-tone="blue">编辑者</span></div>
                            <div class="list-item__desc">素材运营 · zhouyu@luma.app</div>
                          </div>
                          <span class="list-item__meta">5 分钟前</span>
                        </div>
                        <div class="list-item">
                          <LumaAvatar name="苏" tone="pink" />
                          <div class="list-item__body">
                            <div class="list-item__title"><span>苏禾</span><span class="badge badge--outline" data-tone="pink">设计</span></div>
                            <div class="list-item__desc">视觉设计 · suhe@luma.app</div>
                          </div>
                          <span class="list-item__meta">1 小时前</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">徽章、标签与头像</h3>
                      <p class="demo__desc">状态同时用颜色、圆点与文案编码；筛选标签支持点击 × 移除。</p>
                    </div>
                    <span class="demo__meta">badge / chip / avatar</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo-group">
                      <span class="demo-group__label">状态徽章</span>
                      <div class="demo__row demo__row--gap-sm">
                        <LumaBadge tone="green" dot>已发布</LumaBadge>
                        <LumaBadge tone="gold" dot>待发布</LumaBadge>
                        <LumaBadge tone="blue" dot>已排期</LumaBadge>
                        <LumaBadge tone="neutral" dot>草稿</LumaBadge>
                        <LumaBadge tone="green" icon="check">达标</LumaBadge>
                        <LumaBadge tone="red" icon="alert-triangle">需关注</LumaBadge>
                        <LumaBadge tone="brand" large>团队版</LumaBadge>
                      </div>
                    </div>
                    <div class="demo-group">
                      <span class="demo-group__label">可移除筛选标签</span>
                      <div class="demo__row demo__row--gap-sm">
                        <LumaChip
                          v-for="chip in chips"
                          :key="chip.id"
                          :active="chip.active"
                          :count="chip.count"
                          removable
                          icon="filter"
                          @remove="chips = chips.filter((item) => item.id !== chip.id)"
                        >{{ chip.label }}</LumaChip>
                        <span v-if="!chips.length" class="demo__note">筛选标签已全部移除</span>
                      </div>
                    </div>
                    <div class="demo-group">
                      <span class="demo-group__label">头像与头像堆叠</span>
                      <div class="avatar-row">
                        <LumaAvatar name="林" tone="brand" size="sm" />
                        <LumaAvatar name="陈" tone="green" size="lg" status />
                        <LumaAvatar name="周" tone="blue" solid />
                        <LumaAvatar name="苏" tone="pink" round />
                        <div class="avatar-stack">
                          <LumaAvatar name="林" tone="brand" size="sm" />
                          <LumaAvatar name="周" tone="blue" size="sm" />
                          <LumaAvatar name="苏" tone="pink" size="sm" />
                          <LumaAvatar name="陈" tone="green" size="sm" />
                          <span class="avatar-stack__more">+2</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head"><div><h3 class="demo__title">Tree、Timeline 与 Descriptions</h3><p class="demo__desc">树形层级、事件时间线与键值描述列表，覆盖详情页与结构数据展示。</p></div><span class="demo__meta">tree / timeline / descriptions</span></header>
                  <div class="demo__stage">
                    <div class="demo__grid-3">
                      <div class="card" style="padding:12px;border-radius:14px"><div class="card__title" style="margin-bottom:8px"><LumaIcon name="layers" />工作区目录</div><LumaTree v-model="treeKey" :data="treeData" :default-expanded="['root', 't1', 't2']" aria-label="工作区目录" /><p class="demo__note" style="margin-top:8px">当前节点：{{ treeKey }}</p></div>
                      <div class="card" style="padding:12px;border-radius:14px"><div class="card__title" style="margin-bottom:10px"><LumaIcon name="clock" />计划动态</div><LumaTimeline :items="timelineItems" /></div>
                      <div class="card" style="padding:12px;border-radius:14px"><div class="card__title" style="margin-bottom:8px"><LumaIcon name="file" />计划信息</div><LumaDescriptions :items="descItems" :columns="1" bordered /></div>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">轮播与辅助元素</h3>
                      <p class="demo__desc">轮播承载图片与卡片内容；标签、状态点、键盘键与分隔线提供基础信息标注。</p>
                    </div>
                    <span class="demo__meta">carousel / tag / kbd / divider</span>
                  </header>
                  <div class="demo__stage">
                    <LumaCarousel v-model="carouselIndex" :items="carouselItems" :autoplay="false" aria-label="组件特性轮播" />
                    <div class="demo__row demo__row--gap-sm" style="margin-top:14px">
                      <LumaTag tone="brand" dot>品牌</LumaTag><LumaTag tone="green" icon="check">已发布</LumaTag><LumaTag tone="gold" closable>可关闭标签</LumaTag>
                      <LumaStatusDot tone="green" label="在线" pulse /><LumaStatusDot tone="gold" label="同步中" />
                      <LumaKbd>⌘ K</LumaKbd><LumaKbd>Esc</LumaKbd>
                    </div>
                    <LumaDivider label="分隔线" />
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">统计数值与倒计时</h3>
                      <p class="demo__desc">滚动统计数字与倒计时组件，用于数据概览和活动截止时间提示。</p>
                    </div>
                    <span class="demo__meta">statistic / countdown</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__grid-2">
                      <LumaStatistic title="本周净成交" value="¥36,820" trend="+12.4%" note="较上周" icon="trending-up" tone="green" />
                      <LumaStatistic title="目标完成度" value="82" suffix="%" trend="达标" note="69 / 84 条" icon="target" tone="brand" />
                    </div>
                    <div class="demo__divider"></div>
                    <LumaCountdown :target="countdownTarget" title="距离新版本发布还有" />
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div><h3 class="demo__title">筛选栏与看板 Table Filter & Kanban</h3><p class="demo__desc">CRUD 筛选栏与任务看板均以组件形式提供，支持查询、重置、列设置、刷新和拖拽。</p></div>
                    <span class="demo__meta">filter bar / kanban</span>
                  </header>
                  <div class="demo__stage">
                    <LumaTableFilterBar :columns="filterDemoColumns" :hidden-keys="filterDemoHidden" @query="showToast({ title: '已筛选', message: '筛选条件已应用。', tone: 'blue' })" @reset="filterDemoQuery = ''; filterDemoStatus = 'all'; showToast({ title: '已重置', message: '筛选条件已清空。', tone: 'neutral' })" @toggle-column="(key) => (filterDemoHidden = filterDemoHidden.includes(key) ? filterDemoHidden.filter((item) => item !== key) : [...filterDemoHidden, key])">
                      <div class="field luma-filter-bar__field luma-filter-bar__field--search"><LumaSearchInput v-model="filterDemoQuery" placeholder="搜索计划…" /></div>
                      <div class="field luma-filter-bar__field luma-filter-bar__field--select"><LumaSelect v-model="filterDemoStatus" :options="filterDemoStatusOptions" aria-label="投放状态" /></div>
                    </LumaTableFilterBar>
                    <div style="margin-top:16px">
                      <LumaKanbanBoard :columns="kanbanDemoColumns" :cards="kanbanDemoCards" aria-label="组件库示例看板" @move="moveKanban">
                        <template #card="{ card }">
                          <div class="tpl-kanban-card__top"><LumaBadge :tone="card.tone" dot>{{ card.tag }}</LumaBadge></div>
                          <b class="tpl-kanban-card__title">{{ card.title }}</b>
                          <p>{{ card.desc }}</p>
                          <div class="tpl-kanban-card__foot"><span class="owner-cell"><LumaAvatar :name="card.avatar" :tone="card.ownerTone" size="sm" />{{ card.owner }}</span><span class="tpl-kanban-card__due"><LumaIcon name="calendar" />{{ card.due }}</span></div>
                        </template>
                      </LumaKanbanBoard>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section id="feedback" class="comp-section" aria-labelledby="feedback-title">
              <header class="comp-head">
                <div class="comp-head__main">
                  <span class="comp-no">06</span>
                  <div>
                    <h2 id="feedback-title" class="comp-title">反馈提示 Feedback</h2>
                    <p class="comp-sub">Alert、Toast、线性 / 圆环 / 条纹进度与加载指示，覆盖操作结果与过程反馈。</p>
                  </div>
                </div>
                <span class="comp-count">3 组示例</span>
              </header>
              <div class="demo-grid">
                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">提示条 Alert</h3>
                      <p class="demo__desc">四种语义提示，带图标底座、柔光底与关闭按钮；点击 × 可移除任意一条。</p>
                    </div>
                    <span class="demo__meta">{{ visibleAlerts.length }} / 4 visible</span>
                  </header>
                  <div class="demo__stage">
                    <div class="alert-stack">
                      <LumaAlert v-if="visibleAlerts.includes('blue')" tone="blue" icon="info" title="数据将于今晚 23:00 例行同步" description="期间看板数据可能延迟约 5 分钟，不影响已发布内容。" @close="closeAlert('blue')">
                        <template #actions>
                          <button class="btn btn--link btn--sm" type="button" data-toast-title="维护公告" data-toast-message="本次同步预计持续 10 分钟，完成后会自动刷新看板。" data-toast-tone="blue">查看维护公告 <LumaIcon name="arrow-right" /></button>
                        </template>
                      </LumaAlert>
                      <LumaAlert v-if="visibleAlerts.includes('green')" tone="green" icon="check-circle" title="素材已通过审核" description="「夏日气泡水 · 15s 种草」已加入今日发布队列。" @close="closeAlert('green')" />
                      <LumaAlert v-if="visibleAlerts.includes('gold')" tone="gold" icon="alert-triangle" title="预算消耗已达到 80%" description="按当前速度，预计 4 小时后耗尽本周预算。" @close="closeAlert('gold')">
                        <template #actions>
                          <button class="btn btn--link btn--sm" type="button" data-toast-title="预算面板已打开" data-toast-message="演示环境：这里会打开预算调整面板。" data-toast-tone="gold">调整预算 <LumaIcon name="arrow-right" /></button>
                        </template>
                      </LumaAlert>
                      <LumaAlert v-if="visibleAlerts.includes('red')" tone="red" icon="alert-circle" title="支付渠道授权已失效" description="请重新连接支付渠道，避免影响正在投放的计划。" @close="closeAlert('red')" />
                      <LumaButton v-if="visibleAlerts.length < 4" variant="outline" icon="refresh" @click="visibleAlerts = ['blue', 'green', 'gold', 'red']">重置提示条</LumaButton>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">Toast 轻提示</h3>
                      <p class="demo__desc">默认出现在右上角，自动消失，也可手动关闭。</p>
                    </div>
                    <span class="demo__meta">toast</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__row">
                      <LumaButton variant="outline" @click="toast('已保存草稿', '当前编辑内容已保存到本地。', 'brand')">品牌提示</LumaButton>
                      <LumaButton variant="outline" @click="toast('同步完成', '成交数据已更新至最新。', 'green')">成功提示</LumaButton>
                      <LumaButton variant="outline" @click="toast('即将达到预算上限', '本周预算已使用 80%。', 'gold')">警告提示</LumaButton>
                      <LumaButton variant="outline" @click="toast('上传失败', '文件超过 50 MB 限制，请压缩后重试。', 'red')">错误提示</LumaButton>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">进度与加载</h3>
                      <p class="demo__desc">线性进度、条纹进度、圆环进度与旋转加载均可独立使用。</p>
                    </div>
                    <span class="demo__meta">progress / spinner</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo-group">
                      <div class="field__label"><span>上传进度</span><span class="field__count">68%</span></div>
                      <LumaProgress :value="68" />
                      <LumaProgress :value="42" tone="green" style="margin-top:10px" />
                      <LumaProgress :value="86" tone="gold" small style="margin-top:10px" />
                    </div>
                    <div class="demo__group">
                      <div class="demo__row" style="align-items:center;gap:18px">
                        <LumaProgressCircle :value="72" :size="86" :stroke="8" label="预算使用" tone="brand" />
                        <LumaProgressCircle :value="92" :size="86" :stroke="8" label="审核通过" tone="green" />
                      </div>
                      <LumaProgress :value="64" striped animated style="margin-top:12px" />
                      <LumaProgress :value="38" tone="gold" small style="margin-top:8px" />
                    </div>
                    <div class="demo__group">
                      <div class="loading-row"><LumaSpinner size="sm" />正在同步数据…</div>
                      <div class="loading-row"><LumaSpinner size="sm" tone="green" />正在校验素材授权…</div>
                      <div class="demo__row">
                        <LumaButton :loading="true">发布中</LumaButton>
                        <LumaButton variant="outline" :loading="true">保存中</LumaButton>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section id="overlays" class="comp-section" aria-labelledby="overlays-title">
              <header class="comp-head">
                <div class="comp-head__main">
                  <span class="comp-no">07</span>
                  <div>
                    <h2 id="overlays-title" class="comp-title">浮层与弹窗 Overlays</h2>
                    <p class="comp-sub">下拉菜单、气泡提示、确认框、模态框、抽屉、媒体预览与新手引导，统一遮罩与关闭行为。</p>
                  </div>
                </div>
                <span class="comp-count">6 组示例</span>
              </header>
              <div class="demo-grid">
                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">下拉菜单与气泡</h3>
                      <p class="demo__desc">菜单项可搭配快捷键提示与危险操作分隔线；气泡卡片宽度不超过 320px。</p>
                    </div>
                    <span class="demo__meta">dropdown / popover</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__row">
                      <LumaDropdown menu-class="menu--sm" aria-label="行操作菜单">
                        <template #trigger="{ toggle, open }">
                          <LumaButton variant="outline" icon-right="chevron-down" :aria-expanded="open ? 'true' : 'false'" @click="toggle">行操作</LumaButton>
                        </template>
                        <template #default="{ close }">
                          <button class="menu__item" type="button" @click="close(); toast('已进入编辑', '演示环境：打开素材编辑页面。', 'brand')"><LumaIcon name="edit" />编辑<span class="menu__meta">E</span></button>
                          <button class="menu__item" type="button" @click="close(); toast('已复制链接', '分享链接已复制到剪贴板。', 'brand')"><LumaIcon name="link" />复制链接</button>
                          <button class="menu__item" type="button" @click="close(); toast('已收藏素材', '已加入收藏夹。', 'green')"><LumaIcon name="star" />收藏</button>
                          <div class="menu__sep"></div>
                          <button class="menu__item menu__item--danger" type="button" @click="close(); toast('已移入回收站', '可在 30 天内恢复。', 'red')"><LumaIcon name="trash" />删除素材</button>
                        </template>
                      </LumaDropdown>
                      <LumaDropdown menu-class="popover" aria-label="柔光层叠说明">
                        <template #trigger="{ toggle, open }">
                          <LumaButton variant="outline" icon="info" :aria-expanded="open ? 'true' : 'false'" @click="toggle">查看说明</LumaButton>
                        </template>
                        <template #default="{ close }">
                          <div class="demo__row" style="gap:10px;align-items:center;margin-bottom:10px">
                            <span class="icon-tile" data-tone="brand"><LumaIcon name="sparkles" /></span>
                            <div><b style="display:block;font-size:13px;color:var(--ink-900)">柔光层叠</b><span style="font-size:11px;color:var(--text-tertiary)">Light layering</span></div>
                          </div>
                          <p style="font-size:12.5px;color:var(--text-secondary);line-height:1.65">同一束光只出现一次：背景染色、描边、图标徽章与阴影都来自同一个语义色。</p>
                          <div class="demo__row" style="margin-top:12px">
                            <LumaButton variant="outline" @click="close(); toast('已了解', '继续向下浏览更多组件示例。', 'brand')">知道了</LumaButton>
                          </div>
                        </template>
                      </LumaDropdown>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head"><div><h3 class="demo__title">Tooltip、Popover 与 Popconfirm</h3><p class="demo__desc">可访问的悬停提示、气泡卡片与气泡确认；支持 Esc 与点击外部关闭。</p></div><span class="demo__meta">tooltip / popover / popconfirm</span></header>
                  <div class="demo__stage">
                    <div class="demo__row">
                      <LumaTooltip content="这是一条悬停提示"><LumaButton variant="outline" icon="info">悬停查看 Tooltip</LumaButton></LumaTooltip>
                      <LumaTooltip content="下方提示" position="bottom"><LumaButton variant="outline">底部 Tooltip</LumaButton></LumaTooltip>
                      <LumaPopover wide aria-label="柔光层叠说明">
                        <template #trigger="{ toggle, open }"><LumaButton variant="outline" icon="sparkles" :aria-expanded="open ? 'true' : 'false'" @click="toggle">Popover 气泡</LumaButton></template>
                        <template #default="{ close }">
                          <div class="demo__row" style="gap:10px;align-items:center;margin-bottom:8px"><span class="icon-tile" data-tone="brand"><LumaIcon name="sparkles" /></span><div><b style="display:block;font-size:13px;color:var(--ink-900)">柔光层叠</b><span style="font-size:11px;color:var(--text-tertiary)">Light layering</span></div></div>
                          <p style="font-size:12.5px;color:var(--text-secondary);line-height:1.65">同一束光只出现一次：背景染色、描边、图标徽章与阴影都来自同一个语义色。</p>
                          <div class="demo__row" style="margin-top:10px"><LumaButton variant="outline" @click="close()">知道了</LumaButton></div>
                        </template>
                      </LumaPopover>
                      <LumaPopconfirm title="确认移除该成员？" description="移除后对方将无法访问工作区内容。" confirm-text="移除成员" @confirm="popconfirmResult = '已确认移除'; showToast({ title: '成员已移除', message: '操作已执行（演示环境）。', tone: 'red' })" @cancel="popconfirmResult = '已取消'">
                        <template #trigger="{ toggle }"><LumaButton variant="outline" icon="trash" @click="toggle">Popconfirm 确认</LumaButton></template>
                      </LumaPopconfirm>
                    </div>
                    <p class="demo__note" style="margin-top:10px">Popconfirm 结果：{{ popconfirmResult }}</p>
                    <div class="demo__divider"></div>
                    <div class="demo__row">
                      <LumaButton variant="outline" icon="bell" @click="openNotification">发送 Notification</LumaButton>
                      <LumaButton variant="outline" icon="command" @click="openCommand">打开命令面板 ⌘K</LumaButton>
                      <LumaButton variant="outline" icon="eye" @click="previewOpen = true">图片预览</LumaButton>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">模态框、抽屉与确认框</h3>
                      <p class="demo__desc">居中模态框承载表单，侧边抽屉承载筛选，危险确认框用于不可逆操作。</p>
                    </div>
                    <span class="demo__meta">modal / drawer / confirm</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__col">
                      <LumaButton variant="primary" icon="users" block @click="modalOpen = true">邀请成员加入工作区</LumaButton>
                      <LumaButton variant="outline" icon="sliders" block @click="drawerOpen = true">打开筛选抽屉</LumaButton>
                      <LumaButton variant="ghost" block style="color:var(--red-deep)" @click="confirmOpen = true">归档投放计划</LumaButton>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">弹层尺寸与方向 Modal &amp; Drawer</h3>
                      <p class="demo__desc">Modal 支持四种尺寸，Drawer 支持四个方向；内容区域自适应并可内部滚动。</p>
                    </div>
                    <span class="demo__meta">modal size / drawer placement</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo-group">
                      <span class="demo-group__label">Modal 尺寸</span>
                      <div class="demo__row demo__row--gap-sm">
                        <LumaButton v-for="item in modalSizes" :key="item.key" variant="outline" @click="sizeModal = item.key; sizeModalOpen = true">{{ item.label }}</LumaButton>
                      </div>
                    </div>
                    <div class="demo-group">
                      <span class="demo-group__label">Drawer 方向</span>
                      <div class="demo__row demo__row--gap-sm">
                        <LumaButton v-for="placement in (['right', 'left', 'top', 'bottom'] as const)" :key="placement" variant="outline" @click="drawerPlacement = placement; placementDrawerOpen = true">Drawer {{ placement }}</LumaButton>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head"><div><h3 class="demo__title">全功能媒体预览 Media Viewer</h3><p class="demo__desc">支持图片、视频、音频与文本；滚轮缩放 10%–500%、拖动平移、旋转、重置、键盘快捷键、上一张 / 下一张与缩略图。</p></div><span class="demo__meta">image · video · audio · text</span></header>
                  <div class="demo__stage">
                    <div class="tpl-media-viewer-demo">
                      <div v-for="(item, idx) in mediaViewerItems" :key="item.title" class="tpl-media-viewer-card" role="button" tabindex="0" :aria-label="`预览 ${item.title}`" @click="mediaViewerIndex = idx; mediaViewerOpen = true" @keydown.enter="mediaViewerIndex = idx; mediaViewerOpen = true">
                        <span class="tpl-media-viewer-card__media" :style="item.type === 'image' ? { backgroundImage: `url(${item.src})` } : {}">
                          <LumaIcon :name="item.type === 'video' ? 'play' : item.type === 'audio' ? 'activity' : item.type === 'text' ? 'file' : 'image'" />
                        </span>
                        <span class="tpl-media-viewer-card__body"><b>{{ item.title }}</b><small>{{ item.description }}</small></span>
                      </div>
                    </div>
                    <div class="demo__row" style="margin-top:12px">
                      <LumaButton icon="eye" @click="mediaViewerIndex = 0; mediaViewerOpen = true">打开媒体预览</LumaButton>
                      <LumaButton variant="outline" icon="play" @click="mediaViewerIndex = 3; mediaViewerOpen = true">预览视频</LumaButton>
                      <LumaButton variant="outline" icon="activity" @click="mediaViewerIndex = 4; mediaViewerOpen = true">预览音频</LumaButton>
                      <LumaButton variant="outline" icon="file" @click="mediaViewerIndex = 5; mediaViewerOpen = true">预览文本</LumaButton>
                      <span class="demo__note">缩放范围 10%–500%，支持鼠标滚轮、双指捏合、拖动与键盘操作</span>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">新手引导 Tour</h3>
                      <p class="demo__desc">按步骤高亮目标区域并展示引导卡片，支持跳过、上一步与完成。</p>
                    </div>
                    <span class="demo__meta">tour</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__row">
                      <LumaButton icon="sparkles" @click="tourIndex = 0; tourOpen = true">开始页面引导 Tour</LumaButton>
                      <span class="demo__note">引导会依次定位到组件分类与页面模板区域。</span>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section id="states" class="comp-section" aria-labelledby="states-title">
              <header class="comp-head">
                <div class="comp-head__main">
                  <span class="comp-no">08</span>
                  <div>
                    <h2 id="states-title" class="comp-title">加载与空态 States</h2>
                    <p class="comp-sub">骨架屏、加载指示、空态、结果页与占位组件，让等待和没有结果都有清晰表达。</p>
                  </div>
                </div>
                <span class="comp-count">3 组示例</span>
              </header>
              <div class="demo-grid">
                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">加载状态</h3>
                      <p class="demo__desc">骨架屏保持布局稳定，加载指示使用品牌色。</p>
                    </div>
                    <span class="demo__meta">skeleton / loading</span>
                  </header>
                  <div class="demo__stage">
                    <div class="skeleton-card">
                      <div class="skeleton skeleton--title"></div>
                      <div class="skeleton skeleton--line"></div>
                      <div class="skeleton skeleton--line" style="width:72%"></div>
                      <div class="demo__row" style="margin-top:14px">
                        <LumaSpinner size="sm" /><span class="demo__note">正在加载数据…</span>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">空状态</h3>
                      <p class="demo__desc">空态给出下一步动作，而不是只显示一句提示。</p>
                    </div>
                    <span class="demo__meta">empty</span>
                  </header>
                  <div class="demo__stage">
                    <div class="empty">
                      <svg class="empty__art" viewBox="0 0 154 114" fill="none" aria-hidden="true">
                        <defs>
                          <linearGradient id="emptyCard" x1="34" y1="20" x2="120" y2="90" gradientUnits="userSpaceOnUse">
                            <stop class="empty-stop-a"></stop>
                            <stop offset="1" class="empty-stop-b"></stop>
                          </linearGradient>
                          <linearGradient id="emptyRing" x1="94" y1="62" x2="132" y2="100" gradientUnits="userSpaceOnUse">
                            <stop class="svg-stop-a"></stop>
                            <stop offset="1" class="svg-stop-b"></stop>
                          </linearGradient>
                          <filter id="emptyShadow" x="10" y="8" width="134" height="102" filterUnits="userSpaceOnUse">
                            <feDropShadow class="empty-drop-shadow" dx="0" dy="8" stdDeviation="8" flood-opacity=".18"></feDropShadow>
                          </filter>
                        </defs>
                        <ellipse class="empty-shadow" cx="78" cy="102" rx="50" ry="7" opacity=".8"></ellipse>
                        <circle class="empty-pink-soft" cx="118" cy="24" r="10"></circle>
                        <circle class="empty-brand-soft" cx="30" cy="70" r="5"></circle>
                        <g filter="url(#emptyShadow)"><rect class="empty-card-stroke" x="34" y="22" width="76" height="58" rx="15" fill="url(#emptyCard)" stroke-width="1.5"></rect></g>
                        <rect class="empty-bar-1" x="46" y="35" width="26" height="7" rx="3.5"></rect>
                        <rect class="empty-bar-2" x="46" y="48" width="44" height="5" rx="2.5"></rect>
                        <rect class="empty-bar-3" x="46" y="58" width="32" height="5" rx="2.5"></rect>
                        <circle class="empty-glass" cx="104" cy="74" r="17" stroke="url(#emptyRing)" stroke-width="3.2"></circle>
                        <path class="empty-handle" d="M116 86l12 12" stroke-width="4.2" stroke-linecap="round"></path>
                        <path class="empty-plus" d="M104 68v12M98 74h12" stroke-width="2.6" stroke-linecap="round"></path>
                        <path class="empty-spark" d="M124 30l1.8 4.6 4.7 1.8-4.7 1.8-1.8 4.6-1.8-4.6-4.7-1.8 4.7-1.8L124 30z"></path>
                        <circle class="empty-dot-green" cx="34" cy="42" r="3"></circle>
                        <circle class="empty-dot-gold" cx="132" cy="52" r="2.5"></circle>
                      </svg>
                      <h4 class="empty__title">还没有收藏的素材</h4>
                      <p class="empty__desc">把表现优秀的素材收进来，方便在下次投放时快速复用与对比。</p>
                      <LumaButton variant="outline" icon="plus" data-toast-title="已打开素材库" data-toast-message="演示环境：这里会跳转到素材库列表。" data-toast-tone="brand">去素材库看看</LumaButton>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">结果、空态与骨架屏</h3>
                      <p class="demo__desc">Result、Empty 与 Skeleton 组件用于结果反馈、空状态引导与加载占位。</p>
                    </div>
                    <span class="demo__meta">result / empty / skeleton</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__grid-3">
                      <div class="card" style="padding:12px;border-radius:14px"><div class="card__title" style="margin-bottom:8px"><LumaIcon name="alert-circle" />Result 结果页</div><LumaResult status="404" title="404 · 页面不存在" description="你访问的页面可能已被移动或删除。" /><LumaButton variant="outline" style="margin-top:8px" data-toast-title="返回首页" data-toast-message="演示环境：返回首页。" data-toast-tone="brand">返回首页</LumaButton></div>
                      <div class="card" style="padding:12px;border-radius:14px"><div class="card__title" style="margin-bottom:8px"><LumaIcon name="box" />Empty 空态</div><LumaEmpty icon="folder" title="还没有收藏内容" description="收藏的内容会出现在这里，方便下次快速复用。"><LumaButton variant="outline" icon="plus">去收藏</LumaButton></LumaEmpty></div>
                      <div class="card" style="padding:12px;border-radius:14px"><div class="card__title" style="margin-bottom:10px"><LumaIcon name="layers" />Skeleton 骨架屏</div><div class="demo__row" style="gap:10px;align-items:flex-start"><LumaSkeleton variant="avatar" /><div style="flex:1"><LumaSkeleton variant="title" /><LumaSkeleton :rows="3" style="margin-top:8px" /></div></div><div class="demo__row" style="margin-top:12px"><LumaSkeleton variant="button" /><LumaSkeleton variant="button" /></div><LumaSkeleton variant="rect" style="margin-top:10px;height:54px" /></div>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section id="containers" class="comp-section" aria-labelledby="containers-title">
              <header class="comp-head">
                <div class="comp-head__main">
                  <span class="comp-no">09</span>
                  <div>
                    <h2 id="containers-title" class="comp-title">容器与卡片 Containers</h2>
                    <p class="comp-sub">基础卡、色调卡、高亮卡与玻璃卡，以及摘要、提示与快捷操作容器。</p>
                  </div>
                </div>
                <span class="comp-count">4 组示例</span>
              </header>
              <div class="demo-grid">
                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">卡片家族</h3>
                      <p class="demo__desc">中性柔光卡承载常规信息，色调卡与高亮卡突出指标，玻璃卡浮在极光背景之上且不使用白色边框。</p>
                    </div>
                    <span class="demo__meta">4 surfaces</span>
                  </header>
                  <div class="demo__stage demo__stage--aurora">
                    <div class="demo__grid-4">
                      <div class="card card--tone card--pad" data-tone="neutral" style="padding:16px;border-radius:16px">
                        <span class="card__eyebrow">Neutral</span>
                        <div class="card__title" style="font-size:14px">本周计划</div>
                        <p class="card__desc">84 条内容等待发布，覆盖 3 个渠道。</p>
                        <LumaProgress :value="68" small style="margin:14px 0 8px" />
                        <div class="demo__row demo__row--between">
                          <span class="demo__note">已完成 57 / 84</span>
                          <LumaBadge tone="brand">68%</LumaBadge>
                        </div>
                      </div>
                      <div class="card card--tone card--pad" data-tone="green" style="padding:16px;border-radius:16px">
                        <span class="card__eyebrow">Success</span>
                        <div class="card__title" style="font-size:14px">净成交金额</div>
                        <div class="kpi__value" style="margin-top:12px">¥7,741.65</div>
                        <p class="card__desc" style="margin-top:5px">退款 ¥207.15（2.61%），低于行业均值。</p>
                        <div class="demo__row" style="margin-top:14px"><LumaBadge tone="green" icon="check">表现良好</LumaBadge></div>
                      </div>
                      <div class="card card--hl card--pad" data-tone="gold" style="padding:16px;border-radius:16px">
                        <span class="card__eyebrow">Highlight</span>
                        <div class="card__title" style="font-size:14px">投产 ROI</div>
                        <div class="kpi__value" style="margin-top:12px">4.08</div>
                        <p class="card__desc" style="margin-top:5px">整体成交 ÷ 整体消耗 · 不扣退款。</p>
                        <div class="demo__row" style="margin-top:14px"><LumaBadge tone="gold" icon="sparkles">高于均值 12%</LumaBadge></div>
                      </div>
                      <div class="card card--glass card--pad" style="padding:16px;border-radius:16px">
                        <span class="card__eyebrow" style="color:var(--text-tertiary)">Glass</span>
                        <div class="card__title" style="font-size:14px">实时在线</div>
                        <div class="kpi__value" style="margin-top:12px">1,284</div>
                        <p class="card__desc" style="margin-top:5px">当前正在浏览素材库的成员。</p>
                        <div class="demo__row" style="margin-top:14px"><LumaBadge tone="green" dot>实时同步</LumaBadge></div>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">提示与空态容器</h3>
                      <p class="demo__desc">用柔光卡片承载摘要、提示与快捷操作。</p>
                    </div>
                    <span class="demo__meta">card / summary</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__grid-2">
                      <div class="card card--pad" style="padding:16px;border-radius:16px">
                        <div class="card__head">
                          <div><div class="card__title"><LumaIcon name="sparkles" />本周经营摘要</div><p class="card__desc">数据更新于 2 分钟前</p></div>
                          <LumaBadge tone="green" dot>达标</LumaBadge>
                        </div>
                        <p class="card__desc" style="margin-top:10px">近 7 天净成交 ¥36,820，较上周 +12.4%。「夏日气泡水」贡献了 27% 的成交金额。</p>
                        <div class="demo__row" style="margin-top:14px">
                          <LumaButton data-toast-title="查看周报" data-toast-message="演示环境：打开本周经营周报。" data-toast-tone="brand">查看周报<LumaIcon name="arrow-right" /></LumaButton>
                          <LumaButton variant="ghost">调整指标</LumaButton>
                        </div>
                      </div>
                      <div class="card card--tone card--pad" data-tone="blue" style="padding:16px;border-radius:16px">
                        <div class="card__head">
                          <div><div class="card__title"><LumaIcon name="info" />渠道贡献</div><p class="card__desc">按成交金额占比</p></div>
                          <LumaBadge tone="blue" icon="chart">实时</LumaBadge>
                        </div>
                        <div class="list" style="margin-top:10px">
                          <div class="list-item"><span class="status-dot" style="background:var(--brand)"></span><span class="list-item__body">抖音 · 46% <small>¥3,656.45</small></span></div>
                          <div class="list-item"><span class="status-dot" style="background:var(--blue)"></span><span class="list-item__body">小红书 · 31% <small>¥2,464.13</small></span></div>
                          <div class="list-item"><span class="status-dot" style="background:var(--pink)"></span><span class="list-item__body">视频号 · 23% <small>¥1,828.22</small></span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div>
                      <h3 class="demo__title">页面通用组件</h3>
                      <p class="demo__desc">页头、柔光概览、通用列表与定价卡均由组件库统一提供，布局与模板直接组合复用。</p>
                    </div>
                    <span class="demo__meta">header / hero / list / price</span>
                  </header>
                  <div class="demo__stage">
                    <div style="display:flex;flex-direction:column;gap:14px;width:100%">
                      <LumaPageHeader eyebrow="Page header" title="页面标题区域" description="统一页头结构，右侧可放操作按钮。">
                        <template #actions><LumaButton variant="outline" icon="sliders">设置</LumaButton><LumaButton icon="plus">新建</LumaButton></template>
                      </LumaPageHeader>
                      <LumaHeroPanel tone="brand" eyebrow="Hero panel" title="柔光概览面板" description="用于控制台摘要、安全中心和账单摘要等页头概览区域。">
                        <template #aside><LumaBadge tone="brand" dot>实时同步</LumaBadge></template>
                      </LumaHeroPanel>
                      <div class="demo__grid-2">
                        <LumaList label="最近动态">
                          <LumaListItem :clickable="true" tone="brand">
                            <template #icon><span class="icon-tile icon-tile--sm" data-tone="brand"><LumaIcon name="bell" /></span></template>
                            <template #title>投放计划已通过审核</template>
                            <template #meta>2 分钟前</template>
                            <template #description>「夏日气泡水 · 15s 种草」已进入投放队列。</template>
                          </LumaListItem>
                          <LumaListItem :clickable="true" tone="green">
                            <template #icon><span class="icon-tile icon-tile--sm" data-tone="green"><LumaIcon name="check-circle" /></span></template>
                            <template #title>数据同步完成</template>
                            <template #meta>18 分钟前</template>
                            <template #description>成交数据已同步至最新，共 121 条记录。</template>
                          </LumaListItem>
                        </LumaList>
                        <LumaPriceCard name="团队版" description="适合需要协同与完整数据看板的增长团队。" price="¥199" period="/ 月 · 每位成员" :features="['无限投放计划与素材', '完整柔光 KPI 与趋势看板', '团队协作与权限管理']" action-label="开始 14 天试用" action-variant="primary" highlight badge="最受欢迎" />
                      </div>
                    </div>
                  </div>
                </article>

                <article class="demo demo--full">
                  <header class="demo__head">
                    <div><h3 class="demo__title">素材卡 MediaCard</h3><p class="demo__desc">画廊与素材库通用卡片组件，内置勾选、收藏、比例标签、预览与下载操作。</p></div>
                    <span class="demo__meta">media card</span>
                  </header>
                  <div class="demo__stage">
                    <div class="demo__grid-3">
                      <LumaMediaCard v-for="item in mediaDemo" :key="item.id" :title="item.title" :subtitle="`${item.code} · ${item.channel} · ${item.ratio}`" :ratio="item.ratio" :tag="item.tag" :tone="item.tone" :background="item.background" :selected="item.selected" :liked="item.liked" @update:selected="item.selected = $event" @update:liked="item.liked = $event" @preview="showToast({ title: '预览素材', message: item.title, tone: 'brand' })" @download="showToast({ title: '开始下载', message: item.title, tone: 'brand' })" />
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section id="patterns" class="comp-section" aria-labelledby="patterns-title">
              <header class="comp-head">
                <div class="comp-head__main">
                  <span class="comp-no">10</span>
                  <div>
                    <h2 id="patterns-title" class="comp-title">页面模式 Patterns</h2>
                    <p class="comp-sub">12 套完整页面模板已组合以上组件，点击卡片直达模板库并自动选中对应模板。</p>
                  </div>
                </div>
                <span class="comp-count">12 套模板</span>
              </header>
              <div class="pattern-grid">
                <RouterLink v-for="(pattern, index) in patternLinks" :key="pattern.key" class="card pattern-card" :to="{ path: '/templates', query: { template: pattern.key } }">
                  <span class="icon-tile" :data-tone="['brand', 'blue', 'green', 'gold', 'pink'][index % 5]"><LumaIcon :name="pattern.icon" /></span>
                  <span class="pattern-card__body"><b>{{ pattern.title }}</b><small>{{ pattern.desc }}</small></span>
                  <LumaIcon class="pattern-card__arrow" name="arrow-right" />
                </RouterLink>
              </div>
            </section>

            <div class="next-cta">
              <div class="next-cta__copy">
                <span class="card__eyebrow" style="color:var(--brand-deep)">Next · 页面模板</span>
                <h3>组件已经就位，去看看它们在真实页面里的样子。</h3>
                <p>4 套基础布局 + 12 套新增业务模板：CRUD、向导、报表、结果页、通知、日历、画廊、个人团队、认证、帮助、看板与移动端，全部支持全屏预览。</p>
              </div>
              <div class="btn-row">
                <RouterLink class="btn btn--primary" to="/templates">浏览 12 套新增模板<LumaIcon name="arrow-right" /></RouterLink>
                <RouterLink class="btn btn--outline" to="/layouts">4 套基础布局</RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__brand">
          <span class="brand-mark brand-mark--sm" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"></path><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"></path><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"></circle></svg>
          </span>
          <span>Luma Design System · 柔光渐层</span>
        </div>
        <nav class="site-footer__links" aria-label="页脚导航">
          <RouterLink to="/">总览</RouterLink>
          <RouterLink to="/foundations">设计基础</RouterLink>
          <RouterLink to="/layouts">页面布局</RouterLink>
        </nav>
        <span>© 2026 Luma · Vue 3 + Vite + TypeScript 构建</span>
      </div>
    </footer>

    <!-- 浮层：模态框 / 抽屉 / 确认框 -->
    <LumaModal v-model:open="modalOpen" title="邀请成员加入工作区" description="输入邮箱并选择角色，对方将收到一封加入「灵犀工作室」的邀请邮件。" icon="users">
      <form id="invite-form" class="modal-form" @submit.prevent="modalOpen = false; toast('邀请已发送', '成员将收到加入「灵犀工作室」的邮件邀请。', 'green')">
        <div class="field">
          <label class="field__label" for="invite-email"><span class="field__label-text">邮箱地址<span class="field__req">*</span></span></label>
          <LumaInput id="invite-email" v-model="inviteEmail" type="email" placeholder="name@company.com" leading-icon="mail" />
        </div>
        <div class="field">
          <span class="field__label">成员角色</span>
          <LumaSegmented v-model="role" :options="invitationOptions" fill aria-label="成员角色" />
        </div>
        <div class="modal-summary">
          <span class="modal-summary__icon"><LumaIcon name="shield" /></span>
          <div><b>编辑者可以管理素材、计划与数据看板</b><span>可随时在「团队与权限」中调整角色或移除成员。</span></div>
        </div>
      </form>
      <template #footer="{ close }">
        <button class="btn btn--ghost" type="button" @click="close">取消</button>
        <button class="btn btn--primary" type="submit" form="invite-form"><LumaIcon name="send" />发送邀请</button>
      </template>
    </LumaModal>

    <LumaDrawer v-model:open="drawerOpen" title="筛选条件" description="按状态、渠道与负责人组合筛选，结果会实时应用到素材列表。" icon="sliders">
      <div class="drawer__section">
        <div class="drawer__section-title">发布状态<span>可多选</span></div>
        <div class="check-stack">
          <LumaCheckbox :model-value="true">已发布</LumaCheckbox>
          <LumaCheckbox :model-value="true">审核中</LumaCheckbox>
          <LumaCheckbox :model-value="false">草稿</LumaCheckbox>
          <LumaCheckbox :model-value="false">需关注</LumaCheckbox>
        </div>
      </div>
      <div class="drawer__section">
        <div class="drawer__section-title">投放渠道</div>
        <div class="check-stack">
          <LumaCheckbox :model-value="true">抖音</LumaCheckbox>
          <LumaCheckbox :model-value="true">小红书</LumaCheckbox>
          <LumaCheckbox :model-value="false">视频号</LumaCheckbox>
        </div>
      </div>
      <div class="drawer__section">
        <div class="drawer__section-title">数据更新时间<span>每 30 分钟</span></div>
        <div class="card card--tone" data-tone="blue" style="padding:11px 12px;border-radius:12px;display:flex;gap:9px;align-items:center">
          <span class="icon-tile icon-tile--sm" data-tone="blue"><LumaIcon name="refresh" /></span>
          <div><b style="display:block;font-size:12px;color:var(--ink-900)">刚刚完成同步</b><span style="font-size:11px;color:var(--text-tertiary)">共匹配 121 条有效素材</span></div>
        </div>
      </div>
      <template #footer="{ close }">
        <button class="btn btn--ghost" type="button" @click="close">取消</button>
        <button class="btn btn--primary" type="button" style="flex:1" @click="close(); toast('筛选已应用', '已按选中的状态、渠道与负责人更新结果列表。', 'blue')"><LumaIcon name="filter" />应用筛选</button>
      </template>
    </LumaDrawer>

    <LumaModal v-model:open="confirmOpen" title="归档这个投放计划？" description="归档后计划将停止自动发布，历史数据仍会保留，你可以随时恢复。" icon="alert-triangle" tone="red" width="min(440px, calc(100vw - 28px))">
      <div class="modal-summary" style="background:var(--red-soft-2);border-color:var(--red-line)">
        <span class="modal-summary__icon" style="color:var(--red-deep);background:var(--red-soft)"><LumaIcon name="alert-triangle" /></span>
        <div><b>将影响 3 个正在运行的渠道</b><span>归档后不再自动发布，也不会继续消耗预算。</span></div>
      </div>
      <template #footer="{ close }">
        <button class="btn btn--ghost" type="button" @click="close">取消</button>
        <button class="btn btn--danger" type="button" @click="close(); toast('计划已归档', '投放计划已停止自动发布，历史数据保留 180 天。', 'red')"><LumaIcon name="trash" />确认归档</button>
      </template>
    </LumaModal>

    <LumaModal v-model:open="sizeModalOpen" :size="sizeModal" :title="`Modal 尺寸 · ${sizeModal}`" description="通过 size 属性切换 sm / md / lg / fullscreen 四种尺寸。" icon="layers">
      <div class="demo__row"><LumaBadge tone="brand" dot>当前尺寸：{{ sizeModal }}</LumaBadge><LumaBadge tone="blue">支持头部、默认插槽与 footer 插槽</LumaBadge></div>
      <p class="demo__note" style="margin-top:10px">Modal 内容区域会根据尺寸自适应宽高；fullscreen 模式占满视口并内部滚动。</p>
      <template #footer="{ close }"><LumaButton variant="ghost" @click="close">关闭</LumaButton><LumaButton icon="check" @click="close()">确定</LumaButton></template>
    </LumaModal>

    <LumaDrawer v-model:open="placementDrawerOpen" :placement="drawerPlacement" :title="`Drawer · ${drawerPlacement}`" description="通过 placement 属性切换 right / left / top / bottom 四个方向。" icon="sliders">
      <div class="drawer__section"><div class="drawer__section-title">Drawer 内容</div><p class="demo__note">当前方向：{{ drawerPlacement }}。Drawer 支持不同方向、尺寸与 footer 插槽，按 Esc 或点击遮罩关闭。</p></div>
      <template #footer="{ close }"><LumaButton variant="ghost" @click="close">取消</LumaButton><LumaButton icon="check" @click="close()">应用</LumaButton></template>
    </LumaDrawer>

    <LumaImagePreview v-model:open="previewOpen" :images="previewImages" :start-index="0" />
    <LumaImagePreview v-model:open="mediaViewerOpen" :images="mediaViewerItems" :start-index="mediaViewerIndex" />

    <LumaTour v-model:open="tourOpen" v-model:model-value="tourIndex" :steps="tourSteps" aria-label="组件库页面引导" @finish="showToast({ title: '引导完成', message: '你已经了解全部组件分类与页面模板。', tone: 'green' })" @skip="showToast({ title: '已跳过引导', message: '可随时再次点击「开始页面引导」查看。', tone: 'neutral' })" />
  </div>
</template>
