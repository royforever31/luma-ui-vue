import type { App, Component } from "vue";

import LumaCarousel from "./components/data/LumaCarousel.vue";
import LumaCountdown from "./components/data/LumaCountdown.vue";
import LumaDataTable from "./components/data/LumaDataTable.vue";
import LumaDescriptions from "./components/data/LumaDescriptions.vue";
import LumaKpiCard from "./components/data/LumaKpiCard.vue";
import LumaKpiExt from "./components/data/LumaKpiExt.vue";
import LumaPagination from "./components/data/LumaPagination.vue";
import LumaStatistic from "./components/data/LumaStatistic.vue";
import LumaTimeline from "./components/data/LumaTimeline.vue";
import LumaTransfer from "./components/data/LumaTransfer.vue";
import LumaTree from "./components/data/LumaTree.vue";
import LumaAlert from "./components/feedback/LumaAlert.vue";
import LumaProgress from "./components/feedback/LumaProgress.vue";
import LumaProgressCircle from "./components/feedback/LumaProgressCircle.vue";
import LumaResult from "./components/feedback/LumaResult.vue";
import LumaSpinner from "./components/feedback/LumaSpinner.vue";
import ToastHost from "./components/feedback/ToastHost.vue";
import LumaAutoComplete from "./components/form/LumaAutoComplete.vue";
import LumaAvatarUpload from "./components/form/LumaAvatarUpload.vue";
import LumaCascader from "./components/form/LumaCascader.vue";
import LumaCheckbox from "./components/form/LumaCheckbox.vue";
import LumaColorPicker from "./components/form/LumaColorPicker.vue";
import LumaDatePicker from "./components/form/LumaDatePicker.vue";
import LumaDateRange from "./components/form/LumaDateRange.vue";
import LumaDateTimePicker from "./components/form/LumaDateTimePicker.vue";
import LumaDateTimeSecondsPicker from "./components/form/LumaDateTimeSecondsPicker.vue";
import LumaForm from "./components/form/LumaForm.vue";
import LumaFormItem from "./components/form/LumaFormItem.vue";
import LumaInput from "./components/form/LumaInput.vue";
import LumaMultiSelect from "./components/form/LumaMultiSelect.vue";
import LumaNumberInput from "./components/form/LumaNumberInput.vue";
import LumaOtpInput from "./components/form/LumaOtpInput.vue";
import LumaRadioGroup from "./components/form/LumaRadioGroup.vue";
import LumaRangeSlider from "./components/form/LumaRangeSlider.vue";
import LumaSearchInput from "./components/form/LumaSearchInput.vue";
import LumaSelect from "./components/form/LumaSelect.vue";
import LumaSlider from "./components/form/LumaSlider.vue";
import LumaStepper from "./components/form/LumaStepper.vue";
import LumaSwitch from "./components/form/LumaSwitch.vue";
import LumaTextarea from "./components/form/LumaTextarea.vue";
import LumaTimePicker from "./components/form/LumaTimePicker.vue";
import LumaTimeRange from "./components/form/LumaTimeRange.vue";
import LumaUploadDropzone from "./components/form/LumaUploadDropzone.vue";
import LumaUploadGallery from "./components/form/LumaUploadGallery.vue";
import LumaUploadInline from "./components/form/LumaUploadInline.vue";
import LumaUploadQueue from "./components/form/LumaUploadQueue.vue";
import AppTopbar from "./components/layout/AppTopbar.vue";
import AppearanceMenu from "./components/layout/AppearanceMenu.vue";
import BrowserFrame from "./components/layout/BrowserFrame.vue";
import LumaMobileTabBar from "./components/layout/LumaMobileTabBar.vue";
import NotificationPanel from "./components/layout/NotificationPanel.vue";
import PageLoader from "./components/layout/PageLoader.vue";
import UserMenu from "./components/layout/UserMenu.vue";
import WorkspaceShell from "./components/layout/WorkspaceShell.vue";
import LumaCommandPalette from "./components/overlay/LumaCommandPalette.vue";
import LumaDrawer from "./components/overlay/LumaDrawer.vue";
import LumaDropdown from "./components/overlay/LumaDropdown.vue";
import LumaImagePreview from "./components/overlay/LumaImagePreview.vue";
import LumaModal from "./components/overlay/LumaModal.vue";
import LumaFormModal from "./components/overlay/LumaFormModal.vue";
import LumaPopconfirm from "./components/overlay/LumaPopconfirm.vue";
import LumaPopover from "./components/overlay/LumaPopover.vue";
import LumaTour from "./components/overlay/LumaTour.vue";
import AnalyticsTemplate from "./components/templates/AnalyticsTemplate.vue";
import AuthAdvancedTemplate from "./components/templates/AuthAdvancedTemplate.vue";
import CalendarTemplate from "./components/templates/CalendarTemplate.vue";
import CrudTableTemplate from "./components/templates/CrudTableTemplate.vue";
import GalleryTemplate from "./components/templates/GalleryTemplate.vue";
import HelpSearchTemplate from "./components/templates/HelpSearchTemplate.vue";
import KanbanTemplate from "./components/templates/KanbanTemplate.vue";
import MobileLayoutTemplate from "./components/templates/MobileLayoutTemplate.vue";
import NotificationsTemplate from "./components/templates/NotificationsTemplate.vue";
import ProfileTeamTemplate from "./components/templates/ProfileTeamTemplate.vue";
import ResultTemplate from "./components/templates/ResultTemplate.vue";
import WizardFormTemplate from "./components/templates/WizardFormTemplate.vue";
import LumaAvatar from "./components/ui/LumaAvatar.vue";
import LumaBadge from "./components/ui/LumaBadge.vue";
import LumaBreadcrumbs from "./components/ui/LumaBreadcrumbs.vue";
import LumaButton from "./components/ui/LumaButton.vue";
import LumaCalendar from "./components/ui/LumaCalendar.vue";
import LumaCard from "./components/ui/LumaCard.vue";
import LumaChip from "./components/ui/LumaChip.vue";
import LumaCollapse from "./components/ui/LumaCollapse.vue";
import LumaDivider from "./components/ui/LumaDivider.vue";
import LumaEmpty from "./components/ui/LumaEmpty.vue";
import LumaHeroPanel from "./components/ui/LumaHeroPanel.vue";
import LumaIcon from "./components/ui/LumaIcon.vue";
import LumaIconButton from "./components/ui/LumaIconButton.vue";
import LumaKanbanBoard from "./components/ui/LumaKanbanBoard.vue";
import LumaKbd from "./components/ui/LumaKbd.vue";
import LumaList from "./components/ui/LumaList.vue";
import LumaListItem from "./components/ui/LumaListItem.vue";
import LumaMediaCard from "./components/ui/LumaMediaCard.vue";
import LumaMenu from "./components/ui/LumaMenu.vue";
import LumaPageHeader from "./components/ui/LumaPageHeader.vue";
import LumaPriceCard from "./components/ui/LumaPriceCard.vue";
import LumaSegmented from "./components/ui/LumaSegmented.vue";
import LumaSkeleton from "./components/ui/LumaSkeleton.vue";
import LumaSplitButton from "./components/ui/LumaSplitButton.vue";
import LumaStatusDot from "./components/ui/LumaStatusDot.vue";
import LumaSteps from "./components/ui/LumaSteps.vue";
import LumaColumnPicker from "./components/ui/LumaColumnPicker.vue";
import LumaTableFilterBar from "./components/ui/LumaTableFilterBar.vue";
import LumaTableCard from "./components/ui/LumaTableCard.vue";
import LumaTableActions from "./components/ui/LumaTableActions.vue";
import LumaTableActionButton from "./components/ui/LumaTableActionButton.vue";
import LumaTabs from "./components/ui/LumaTabs.vue";
import LumaTag from "./components/ui/LumaTag.vue";
import LumaTooltip from "./components/ui/LumaTooltip.vue";

import { clickOutside } from "./directives/clickOutside";
import { mountIconSprite } from "./icons/icons";
import "./styles/lib.css";

// ---------------------------------------------------------------------------
// 组件（按需具名 import）
// ---------------------------------------------------------------------------
export {
  LumaCarousel,
  LumaCountdown,
  LumaDataTable,
  LumaDescriptions,
  LumaKpiCard,
  LumaKpiExt,
  LumaPagination,
  LumaStatistic,
  LumaTimeline,
  LumaTransfer,
  LumaTree,
  LumaAlert,
  LumaProgress,
  LumaProgressCircle,
  LumaResult,
  LumaSpinner,
  ToastHost,
  LumaAutoComplete,
  LumaAvatarUpload,
  LumaCascader,
  LumaCheckbox,
  LumaColorPicker,
  LumaDatePicker,
  LumaDateRange,
  LumaDateTimePicker,
  LumaDateTimeSecondsPicker,
  LumaDateTimeSecondsPicker as DateTimeSecondsPicker,
  LumaForm,
  LumaFormItem,
  LumaInput,
  LumaMultiSelect,
  LumaNumberInput,
  LumaOtpInput,
  LumaRadioGroup,
  LumaRangeSlider,
  LumaSearchInput,
  LumaSelect,
  LumaSlider,
  LumaStepper,
  LumaSwitch,
  LumaTextarea,
  LumaTimePicker,
  LumaTimeRange,
  LumaUploadDropzone,
  LumaUploadGallery,
  LumaUploadInline,
  LumaUploadQueue,
  AppTopbar,
  AppearanceMenu,
  BrowserFrame,
  LumaMobileTabBar,
  NotificationPanel,
  PageLoader,
  UserMenu,
  WorkspaceShell,
  LumaCommandPalette,
  LumaDrawer,
  LumaDropdown,
  LumaImagePreview,
  LumaModal,
  LumaFormModal,
  LumaPopconfirm,
  LumaPopover,
  LumaTour,
  AnalyticsTemplate,
  AuthAdvancedTemplate,
  CalendarTemplate,
  CrudTableTemplate,
  GalleryTemplate,
  HelpSearchTemplate,
  KanbanTemplate,
  MobileLayoutTemplate,
  NotificationsTemplate,
  ProfileTeamTemplate,
  ResultTemplate,
  WizardFormTemplate,
  LumaAvatar,
  LumaBadge,
  LumaBreadcrumbs,
  LumaButton,
  LumaCalendar,
  LumaCard,
  LumaChip,
  LumaCollapse,
  LumaDivider,
  LumaEmpty,
  LumaHeroPanel,
  LumaIcon,
  LumaIconButton,
  LumaKanbanBoard,
  LumaKbd,
  LumaList,
  LumaListItem,
  LumaMediaCard,
  LumaMenu,
  LumaPageHeader,
  LumaPriceCard,
  LumaSegmented,
  LumaSkeleton,
  LumaSplitButton,
  LumaStatusDot,
  LumaSteps,
  LumaColumnPicker,
  LumaTableFilterBar,
  LumaTableCard,
  LumaTableActions,
  LumaTableActionButton,
  LumaTabs,
  LumaTag,
  LumaTooltip,
};

// ---------------------------------------------------------------------------
// 公共类型
// ---------------------------------------------------------------------------
export type { CalendarEventItem } from "./components/ui/LumaCalendar.vue";
export type { CarouselItem } from "./components/data/LumaCarousel.vue";
export type { CascaderOption } from "./components/form/LumaCascader.vue";
export type { CollapseItem } from "./components/ui/LumaCollapse.vue";
export type { CommandItem } from "./components/overlay/LumaCommandPalette.vue";
export type { DataColumn } from "./components/data/LumaDataTable.vue";
export type { DataRow } from "./components/data/LumaDataTable.vue";
export type { DateRangeValue } from "./components/form/LumaDateRange.vue";
export type { DateTimeValue } from "./components/form/LumaDateTimePicker.vue";
export type { DescriptionItem } from "./components/data/LumaDescriptions.vue";
export type { FilterColumn } from "./components/ui/LumaTableFilterBar.vue";
export type { GalleryUploadItem } from "./components/form/LumaUploadGallery.vue";
export type { KanbanCardBase } from "./components/ui/LumaKanbanBoard.vue";
export type { KanbanColumn } from "./components/ui/LumaKanbanBoard.vue";
export type { MenuGroup } from "./components/ui/LumaMenu.vue";
export type { MenuItem } from "./components/ui/LumaMenu.vue";
export type { MobileTabItem } from "./components/layout/LumaMobileTabBar.vue";
export type { MultiOption } from "./components/form/LumaMultiSelect.vue";
export type { PreviewImage } from "./components/overlay/LumaImagePreview.vue";
export type { QueueRow } from "./components/form/LumaUploadQueue.vue";
export type { QueueStatus } from "./components/form/LumaUploadQueue.vue";
export type { RadioOption } from "./components/form/LumaRadioGroup.vue";
export type { SegmentedOption } from "./components/ui/LumaSegmented.vue";
export type { SelectOption } from "./components/form/LumaSelect.vue";
export type { StepItem } from "./components/ui/LumaSteps.vue";
export type { TabOption } from "./components/ui/LumaTabs.vue";
export type { TimeRangeValue } from "./components/form/LumaTimeRange.vue";
export type { TimelineItem } from "./components/data/LumaTimeline.vue";
export type { TourStep } from "./components/overlay/LumaTour.vue";
export type { TransferItem } from "./components/data/LumaTransfer.vue";
export type { TreeNode } from "./components/data/LumaTree.vue";
export type { UploadFileItem } from "./components/form/LumaUploadDropzone.vue";

// ---------------------------------------------------------------------------
// 组合式 API / 图标 / 指令 / 工具
// ---------------------------------------------------------------------------
export * from "./composables/theme";
export * from "./composables/toast";
export * from "./composables/notification";
export * from "./composables/useCountUp";
export * from "./composables/useLayoutEnhancements";
export * from "./icons/icons";
export * from "./utils/format";
export * from "./utils/count";
export * from "./utils/upload";
export * from "./utils/datetime";
export * from "./components/form/formContext";
export { clickOutside };

// 兼容常见命名：showToast / toast、useNotifications / useNotification
export { showToast as toast } from "./composables/toast";
export { useNotifications as useNotification } from "./composables/notification";

// ---------------------------------------------------------------------------
// 插件入口：app.use(installLumaUI) 或 app.use(LumaUI)
// 全局注册全部 Luma* 组件与 v-click-outside 指令并挂载图标 Sprite；
// 非 Luma* 命名（如页面模板）仍可通过具名 import 使用。
// ---------------------------------------------------------------------------
/** 全部可导出组件映射（含页面模板）。 */
export const components: Record<string, Component> = {
  LumaCarousel,
  LumaCountdown,
  LumaDataTable,
  LumaDescriptions,
  LumaKpiCard,
  LumaKpiExt,
  LumaPagination,
  LumaStatistic,
  LumaTimeline,
  LumaTransfer,
  LumaTree,
  LumaAlert,
  LumaProgress,
  LumaProgressCircle,
  LumaResult,
  LumaSpinner,
  ToastHost,
  LumaAutoComplete,
  LumaAvatarUpload,
  LumaCascader,
  LumaCheckbox,
  LumaColorPicker,
  LumaDatePicker,
  LumaDateRange,
  LumaDateTimePicker,
  LumaDateTimeSecondsPicker,
  LumaForm,
  LumaFormItem,
  LumaInput,
  LumaMultiSelect,
  LumaNumberInput,
  LumaOtpInput,
  LumaRadioGroup,
  LumaRangeSlider,
  LumaSearchInput,
  LumaSelect,
  LumaSlider,
  LumaStepper,
  LumaSwitch,
  LumaTextarea,
  LumaTimePicker,
  LumaTimeRange,
  LumaUploadDropzone,
  LumaUploadGallery,
  LumaUploadInline,
  LumaUploadQueue,
  AppTopbar,
  AppearanceMenu,
  BrowserFrame,
  LumaMobileTabBar,
  NotificationPanel,
  PageLoader,
  UserMenu,
  WorkspaceShell,
  LumaCommandPalette,
  LumaDrawer,
  LumaDropdown,
  LumaImagePreview,
  LumaModal,
  LumaFormModal,
  LumaPopconfirm,
  LumaPopover,
  LumaTour,
  AnalyticsTemplate,
  AuthAdvancedTemplate,
  CalendarTemplate,
  CrudTableTemplate,
  GalleryTemplate,
  HelpSearchTemplate,
  KanbanTemplate,
  MobileLayoutTemplate,
  NotificationsTemplate,
  ProfileTeamTemplate,
  ResultTemplate,
  WizardFormTemplate,
  LumaAvatar,
  LumaBadge,
  LumaBreadcrumbs,
  LumaButton,
  LumaCalendar,
  LumaCard,
  LumaChip,
  LumaCollapse,
  LumaDivider,
  LumaEmpty,
  LumaHeroPanel,
  LumaIcon,
  LumaIconButton,
  LumaKanbanBoard,
  LumaKbd,
  LumaList,
  LumaListItem,
  LumaMediaCard,
  LumaMenu,
  LumaPageHeader,
  LumaPriceCard,
  LumaSegmented,
  LumaSkeleton,
  LumaSplitButton,
  LumaStatusDot,
  LumaSteps,
  LumaColumnPicker,
  LumaTableFilterBar,
  LumaTableCard,
  LumaTableActions,
  LumaTableActionButton,
  LumaTabs,
  LumaTag,
  LumaTooltip,
};

/** 全局注册的 Luma* 组件映射。 */
export const lumaComponents: Record<string, Component> = {
  LumaCarousel,
  LumaCountdown,
  LumaDataTable,
  LumaDescriptions,
  LumaKpiCard,
  LumaKpiExt,
  LumaPagination,
  LumaStatistic,
  LumaTimeline,
  LumaTransfer,
  LumaTree,
  LumaAlert,
  LumaProgress,
  LumaProgressCircle,
  LumaResult,
  LumaSpinner,
  LumaAutoComplete,
  LumaAvatarUpload,
  LumaCascader,
  LumaCheckbox,
  LumaColorPicker,
  LumaDatePicker,
  LumaDateRange,
  LumaDateTimePicker,
  LumaDateTimeSecondsPicker,
  LumaForm,
  LumaFormItem,
  LumaInput,
  LumaMultiSelect,
  LumaNumberInput,
  LumaOtpInput,
  LumaRadioGroup,
  LumaRangeSlider,
  LumaSearchInput,
  LumaSelect,
  LumaSlider,
  LumaStepper,
  LumaSwitch,
  LumaTextarea,
  LumaTimePicker,
  LumaTimeRange,
  LumaUploadDropzone,
  LumaUploadGallery,
  LumaUploadInline,
  LumaUploadQueue,
  LumaMobileTabBar,
  LumaCommandPalette,
  LumaDrawer,
  LumaDropdown,
  LumaImagePreview,
  LumaModal,
  LumaFormModal,
  LumaPopconfirm,
  LumaPopover,
  LumaTour,
  LumaAvatar,
  LumaBadge,
  LumaBreadcrumbs,
  LumaButton,
  LumaCalendar,
  LumaCard,
  LumaChip,
  LumaCollapse,
  LumaDivider,
  LumaEmpty,
  LumaHeroPanel,
  LumaIcon,
  LumaIconButton,
  LumaKanbanBoard,
  LumaKbd,
  LumaList,
  LumaListItem,
  LumaMediaCard,
  LumaMenu,
  LumaPageHeader,
  LumaPriceCard,
  LumaSegmented,
  LumaSkeleton,
  LumaSplitButton,
  LumaStatusDot,
  LumaSteps,
  LumaColumnPicker,
  LumaTableFilterBar,
  LumaTableCard,
  LumaTableActions,
  LumaTableActionButton,
  LumaTabs,
  LumaTag,
  LumaTooltip,
};

export interface LumaUI {
  install: (app: App) => void;
}

export function installLumaUI(app: App): void {
  for (const [name, component] of Object.entries(lumaComponents)) {
    app.component(name, component);
  }
  app.directive("click-outside", clickOutside);
  mountIconSprite();
}

const LumaUI: LumaUI = { install: installLumaUI };

export default LumaUI;
