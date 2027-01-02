<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import LumaAvatar from "@/components/ui/LumaAvatar.vue";
import LumaTabs from "@/components/ui/LumaTabs.vue";
import LumaIconButton from "@/components/ui/LumaIconButton.vue";
import LumaTableActions from "@/components/ui/LumaTableActions.vue";
import LumaTableActionButton from "@/components/ui/LumaTableActionButton.vue";
import LumaModal from "@/components/overlay/LumaModal.vue";
import LumaForm from "@/components/form/LumaForm.vue";
import LumaFormItem from "@/components/form/LumaFormItem.vue";
import LumaInput from "@/components/form/LumaInput.vue";
import LumaTextarea from "@/components/form/LumaTextarea.vue";
import LumaSelect from "@/components/form/LumaSelect.vue";
import LumaAvatarUpload from "@/components/form/LumaAvatarUpload.vue";
import LumaDataTable, { type DataColumn, type DataRow } from "@/components/data/LumaDataTable.vue";
import LumaProgress from "@/components/feedback/LumaProgress.vue";
import type { FormRule } from "@/components/form/formContext";
import { showToast } from "@/composables/toast";
import LumaCard from "@/components/ui/LumaCard.vue";
import LumaTableCard from "@/components/ui/LumaTableCard.vue";

const tab = ref("profile");
const tabs = [
  { value: "profile", label: "个人资料", icon: "user" },
  { value: "team", label: "团队成员", icon: "users", count: 6 },
  { value: "security", label: "账号安全", icon: "shield" },
  { value: "billing", label: "账单与套餐", icon: "card" }
];
const avatarUrl = ref("");
const formRef = ref<InstanceType<typeof LumaForm> | null>(null);
const profile = reactive({ name: "林夏", email: "linxia@luma.app", role: "strategy", bio: "负责品牌投放策略与增长实验，关注长期复利与内容效率。" });
const roleOptions = [
  { value: "strategy", label: "投放策略负责人", icon: "target" },
  { value: "ops", label: "素材运营", icon: "layers" },
  { value: "design", label: "视觉设计", icon: "palette" }
];
const rules: Record<string, FormRule[]> = {
  name: [{ required: true, message: "请输入姓名" }, { max: 20, message: "姓名最多 20 个字符" }],
  email: [{ required: true, message: "请输入邮箱" }, { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "邮箱格式不正确" }],
  bio: [{ max: 120, message: "简介最多 120 个字符" }]
};
const summaryItems = computed(() => [
  { label: "姓名", value: profile.name || "—" },
  { label: "邮箱", value: profile.email || "—" },
  { label: "职位", value: roleOptions.find((item) => item.value === profile.role)?.label || "—" }
]);

const inviteOpen = ref(false);
const inviteEmail = ref("");
const inviteRole = ref("editor");
const inviteRoleOptions = [
  { value: "editor", label: "编辑者", icon: "edit" },
  { value: "admin", label: "管理员", icon: "shield" },
  { value: "viewer", label: "只读成员", icon: "eye" }
];

const securityCheck = reactive({ score: 92, lastChecked: "2 分钟前", checking: false });
const passwordForm = reactive({ current: "", next: "", confirm: "" });
const loginMethods = [
  { id: "password", title: "工作邮箱 + 密码", meta: "linxia@luma.app · 上次修改于 30 天前", icon: "mail", tone: "brand", status: "已启用", badgeTone: "green", action: "修改", toast: "修改密码" },
  { id: "sso", title: "企业 SSO", meta: "通过企业身份提供方登录，已加入 12 位成员", icon: "shield", tone: "blue", status: "已连接", badgeTone: "blue", action: "管理", toast: "企业 SSO 设置" },
  { id: "passkey", title: "通行密钥", meta: "使用设备面容或指纹快速登录，免输密码", icon: "lock", tone: "gold", status: "待添加", badgeTone: "gold", action: "添加", toast: "添加通行密钥" }
];
const devices = ref([
  { id: "mac", title: "MacBook Pro · Chrome", meta: "上海 · macOS 15 · 最近活跃：刚刚", icon: "monitor", tone: "brand", current: true },
  { id: "iphone", title: "iPhone 15 Pro · Luma App", meta: "杭州 · iOS 18 · 最近活跃：18 分钟前", icon: "smartphone", tone: "blue", current: false },
  { id: "safari", title: "Safari · macOS", meta: "北京 · 最近活跃：3 天前", icon: "globe", tone: "gold", current: false }
]);

function saveProfile() {
  if (!formRef.value?.validate()) { showToast({ title: "请检查表单", message: "完善必填项后再保存。", tone: "gold" }); return; }
  showToast({ title: "个人资料已保存", message: "更改已同步到所有设备。", tone: "green" });
}
function sendInvite() {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail.value)) { showToast({ title: "邮箱格式不正确", message: "请输入有效的成员邮箱。", tone: "red" }); return; }
  inviteOpen.value = false;
  showToast({ title: "邀请已发送", message: `已向 ${inviteEmail.value} 发送团队邀请。`, tone: "green" });
  inviteEmail.value = "";
}
function removeMember() { showToast({ title: "已移除成员", message: "成员已从工作区移除（演示环境）。", tone: "red" }); }
function securityAction(title: string, message: string, tone: "brand" | "green" | "gold" | "red" = "brand") {
  showToast({ title, message, tone });
}
function runSecurityCheck() {
  if (securityCheck.checking) return;
  securityCheck.checking = true;
  window.setTimeout(() => {
    securityCheck.checking = false;
    securityCheck.score = 98;
    securityCheck.lastChecked = "刚刚";
    showToast({ title: "安全检测完成", message: "当前账号已开启 3 项保护，安全评分 98。", tone: "green" });
  }, 520);
}
function updatePassword() {
  if (!passwordForm.current || !passwordForm.next) { securityAction("请填写完整", "当前密码与新密码不能为空。", "gold"); return; }
  if (passwordForm.next.length < 8) { securityAction("新密码过短", "建议至少 12 位，包含大小写字母与数字。", "gold"); return; }
  if (passwordForm.next !== passwordForm.confirm) { securityAction("两次输入不一致", "请确认新密码与确认密码完全一致。", "red"); return; }
  passwordForm.current = "";
  passwordForm.next = "";
  passwordForm.confirm = "";
  securityAction("密码已更新", "下次登录请使用新密码，其他设备将需要重新登录。", "green");
}
function signOutDevice(id: string) {
  devices.value = devices.value.filter((device) => device.id !== id);
  securityAction("设备已下线", "该设备的登录会话已失效。", "red");
}
function signOutAll() {
  devices.value = devices.value.filter((device) => device.current);
  securityAction("已退出其他设备", "除当前设备外的会话已全部失效。", "green");
}

const memberColumns: DataColumn[] = [
  { key: "name", label: "成员" },
  { key: "role", label: "角色" },
  { key: "team", label: "团队" },
  { key: "status", label: "状态" },
  { key: "action", label: "操作", align: "right" }
];
const memberRows: DataRow[] = [
  { id: "m1", name: "林夏", email: "linxia@luma.app", initial: "林", tone: "brand", role: "管理员", roleTone: "brand", team: "增长策略", status: "在线", statusTone: "green" },
  { id: "m2", name: "周予", email: "zhouyu@luma.app", initial: "周", tone: "blue", role: "编辑者", roleTone: "blue", team: "素材运营", status: "5 分钟前", statusTone: "green" },
  { id: "m3", name: "苏禾", email: "suhe@luma.app", initial: "苏", tone: "pink", role: "设计", roleTone: "pink", team: "视觉设计", status: "1 小时前", statusTone: "neutral" },
  { id: "m4", name: "陈默", email: "chenmo@luma.app", initial: "陈", tone: "green", role: "只读成员", roleTone: "neutral", team: "数据分析", status: "已邀请", statusTone: "gold" }
];
const invoices: DataRow[] = [
  { id: "INV-2025-05", date: "2025-05-01", plan: "团队版 · 年付", amount: "¥159.00", status: "已支付", tone: "green" },
  { id: "INV-2025-04", date: "2025-04-01", plan: "团队版 · 年付", amount: "¥159.00", status: "已支付", tone: "green" },
  { id: "INV-2025-03", date: "2025-03-01", plan: "团队版 · 年付", amount: "¥159.00", status: "已支付", tone: "green" }
];
const invoiceColumns: DataColumn[] = [
  { key: "id", label: "发票编号" },
  { key: "date", label: "日期" },
  { key: "plan", label: "套餐" },
  { key: "amount", label: "金额", align: "right" },
  { key: "status", label: "状态" }
];
const permissionColumns: DataColumn[] = [
  { key: "feature", label: "权限" },
  { key: "admin", label: "管理员" },
  { key: "editor", label: "编辑者" },
  { key: "viewer", label: "只读成员" }
];
const permissionRows: DataRow[] = [
  { id: "p1", feature: "管理成员与权限", admin: true, editor: false, viewer: false },
  { id: "p2", feature: "创建与编辑投放计划", admin: true, editor: true, viewer: false },
  { id: "p3", feature: "查看数据报表与导出", admin: true, editor: true, viewer: true }
];
</script>

<template>
  <div class="tpl-page tpl-acct-page">
    <header class="tpl-head">
      <div>
        <span class="eyebrow">Settings · 个人中心</span>
        <h1>账号与团队</h1>
        <p>个人资料、团队成员与权限、账号安全和账单套餐的完整设置中心。</p>
      </div>
    </header>

    <LumaCard variant="default" padding="none" class="tpl-settings-shell tpl-acct-shell">
      <LumaTabs v-model="tab" :options="tabs" aria-label="设置分区" />
      <div class="tpl-settings-body tpl-acct-body">
        <!-- 个人资料 -->
        <template v-if="tab === 'profile'">
          <div class="tpl-acct-subhead">
            <div><h2>个人资料</h2><p>维护你在工作区内的头像、姓名与联系方式；这些信息会展示在成员列表与评论中。</p></div>
            <LumaButton icon="check" @click="saveProfile">保存更改</LumaButton>
          </div>
          <div class="tpl-profile-grid tpl-acct-profile-grid">
            <LumaCard variant="default" padding="none" class="tpl-profile-card tpl-acct-identity">
              <LumaAvatarUpload v-model="avatarUrl" label="个人头像" hint="支持 JPG / PNG，建议 1:1，≤ 2 MB" />
              <div class="tpl-acct-divider"></div>
              <span class="tpl-acct-member-chip"><LumaIcon name="sparkles" />团队版成员 · 10 人席位</span>
              <div class="tpl-acct-divider"></div>
              <div v-for="item in summaryItems" :key="item.label" class="tpl-acct-info-row">
                <span>{{ item.label }}</span><b>{{ item.value }}</b>
              </div>
            </LumaCard>
            <LumaCard variant="default" padding="none" class="tpl-acct-form-card">
              <div class="tpl-acct-card-head">
                <div><div class="card__title"><LumaIcon name="edit" />基本资料</div><p class="card__desc">修改后会实时同步到团队成员与评论区。</p></div>
              </div>
              <LumaForm ref="formRef" :model="profile" :rules="rules" aria-label="个人资料" class="tpl-acct-form">
                <div class="tpl-form-grid">
                  <LumaFormItem prop="name" label="姓名" required><LumaInput v-model="profile.name" placeholder="请输入姓名" clearable /></LumaFormItem>
                  <LumaFormItem prop="email" label="工作邮箱" required><LumaInput v-model="profile.email" type="email" leading-icon="mail" /></LumaFormItem>
                </div>
                <LumaFormItem prop="role" label="职位"><LumaSelect v-model="profile.role" :options="roleOptions" aria-label="职位" /></LumaFormItem>
                <LumaFormItem prop="bio" label="个人简介" hint="展示在成员列表与评论中"><LumaTextarea v-model="profile.bio" :maxlength="120" /></LumaFormItem>
                <div class="tpl-acct-note"><LumaIcon name="info" />个人资料仅对工作区成员可见；如需隐藏在线状态，请前往偏好设置。</div>
                <div class="tpl-form-actions"><LumaButton variant="ghost">取消</LumaButton><LumaButton icon="check" @click="saveProfile">保存更改</LumaButton></div>
              </LumaForm>
            </LumaCard>
          </div>
        </template>

        <!-- 团队成员 -->
        <template v-else-if="tab === 'team'">
          <div class="tpl-acct-subhead">
            <div><h2>团队成员</h2><p>团队版支持最多 10 位成员协作；管理成员角色、团队归属与访问状态。</p></div>
            <LumaButton icon="plus" @click="inviteOpen = true">邀请成员</LumaButton>
          </div>
          <div class="tpl-team-head">
            <div><b>团队成员 · 6 / 10</b><span>团队版支持最多 10 位成员协作，当前已加入 6 位成员。</span></div>
          </div>
          <LumaTableCard
            class="tpl-member-card"
            :columns="memberColumns"
            icon="users"
            search-placeholder="搜索成员…"
            title="成员列表"
          >
            <template #default="{ search }">
              <LumaDataTable :columns="memberColumns" :rows="memberRows" :show-header="false" :searchable="false" :search-value="search" :selectable="false">
                <template #cell-name="{ row }"><span class="owner-cell"><LumaAvatar :name="String(row.initial)" :tone="String(row.tone)" size="sm" /><span class="tpl-member-cell"><b>{{ row.name }}</b><small>{{ row.email }}</small></span></span></template>
                <template #cell-role="{ row }"><LumaBadge :tone="String(row.roleTone)" dot>{{ row.role }}</LumaBadge></template>
                <template #cell-status="{ row }"><LumaBadge :tone="String(row.statusTone)" dot>{{ row.status }}</LumaBadge></template>
                <template #cell-action="{ row }">
                  <LumaTableActions><LumaTableActionButton icon="edit" label="编辑成员" /><LumaTableActionButton v-if="row.id !== 'm1'" icon="trash" label="移除成员" tone="danger" @click="removeMember" /></LumaTableActions>
                </template>
              </LumaDataTable>
            </template>
          </LumaTableCard>
          <LumaTableCard
            class="tpl-permission-card"
            :columns="permissionColumns"
            icon="shield"
            :show-toolbar="false"
            title="角色权限矩阵"
          >
            <LumaDataTable :columns="permissionColumns" :rows="permissionRows" :show-header="false" :searchable="false" :selectable="false">
              <template #cell-admin="{ row }"><LumaIcon :name="row.admin ? 'check-circle' : 'x'" :class="row.admin ? 'perm-yes' : 'perm-no'" /></template>
              <template #cell-editor="{ row }"><LumaIcon :name="row.editor ? 'check-circle' : 'x'" :class="row.editor ? 'perm-yes' : 'perm-no'" /></template>
              <template #cell-viewer="{ row }"><LumaIcon :name="row.viewer ? 'check-circle' : 'x'" :class="row.viewer ? 'perm-yes' : 'perm-no'" /></template>
            </LumaDataTable>
          </LumaTableCard>
        </template>

        <!-- 账号安全 -->
        <template v-else-if="tab === 'security'">
          <div class="tpl-acct-subhead">
            <div><h2>账号与安全</h2><p>企业 SSO、登录设备与两步验证集中管理；离开公共设备时可随时下线全部会话。</p></div>
            <LumaButton variant="outline" icon="refresh" :loading="securityCheck.checking" @click="runSecurityCheck">重新检测</LumaButton>
          </div>
          <section class="tpl-acct-hero">
            <div class="tpl-acct-hero__main">
              <span class="tpl-acct-hero__badge"><LumaIcon name="shield" />账号保护中</span>
              <h3>登录与认证已开启 3 项保护</h3>
              <p>企业 SSO、通行密钥与两步验证统一在工作区内管理。离开公共设备时，可随时下线全部会话。</p>
              <div class="tpl-acct-metrics">
                <div><b>{{ securityCheck.score }}</b><span>安全评分</span></div>
                <div><b>3 / 5</b><span>已启用保护</span></div>
                <div><b>{{ devices.length }} 台</b><span>活跃设备</span></div>
                <div><b>{{ securityCheck.lastChecked }}</b><span>最近一次检测</span></div>
              </div>
            </div>
            <div class="tpl-acct-hero__side">
              <span class="tpl-acct-lock"><LumaIcon name="lock" /></span>
              <div class="tpl-acct-last-login"><b>最近登录</b><span>上海 · Chrome · macOS</span></div>
            </div>
          </section>

          <div class="tpl-acct-grid tpl-acct-grid--security">
            <LumaCard variant="default" padding="none" class="tpl-acct-card">
              <div class="tpl-acct-card-head">
                <div><div class="card__title"><LumaIcon name="mail" />登录方式</div><p class="card__desc">管理用于登录工作区的凭证与身份提供方。</p></div>
                <LumaBadge tone="brand" dot>3 项可用</LumaBadge>
              </div>
              <div class="tpl-acct-list">
                <div v-for="method in loginMethods" :key="method.id" class="tpl-acct-row">
                  <span class="icon-tile" :data-tone="method.tone"><LumaIcon :name="method.icon" /></span>
                  <div class="tpl-acct-row__main"><b>{{ method.title }}</b><span>{{ method.meta }}</span></div>
                  <div class="tpl-acct-row__actions">
                    <LumaBadge :tone="method.badgeTone" dot>{{ method.status }}</LumaBadge>
                    <LumaButton variant="outline" class="tpl-acct-btn-sm" @click="securityAction(method.toast, '演示环境：此处会打开对应的安全设置。', 'brand')">{{ method.action }}</LumaButton>
                  </div>
                </div>
              </div>
            </LumaCard>

            <LumaCard variant="default" padding="none" class="tpl-acct-card">
              <div class="tpl-acct-card-head">
                <div><div class="card__title"><LumaIcon name="shield" />两步验证</div><p class="card__desc">登录时增加一次性验证码，保护账号免受密码泄露影响。</p></div>
                <LumaBadge tone="green" dot>已开启</LumaBadge>
              </div>
              <div class="tpl-acct-inset">
                <span class="icon-tile" data-tone="green"><LumaIcon name="shield" /></span>
                <div><b>身份验证器应用</b><span>已绑定 1 台设备 · 恢复码剩余 8 个</span></div>
              </div>
              <div class="tpl-acct-otp" aria-label="两步验证码示例">
                <span v-for="(digit, idx) in ['8', '4', '2', '1', '', '9', '7']" :key="idx">
                  <template v-if="digit">{{ digit }}</template><i v-else>—</i>
                </span>
              </div>
              <div class="tpl-acct-card-actions">
                <LumaButton variant="outline" icon="download" class="tpl-acct-btn-sm" @click="securityAction('恢复码已下载', '恢复码已保存到本地（演示环境）。', 'green')">下载恢复码</LumaButton>
                <LumaButton variant="ghost" class="tpl-acct-btn-sm" @click="securityAction('重新配置两步验证', '请使用身份验证器扫描新的二维码。', 'brand')">重新配置</LumaButton>
              </div>
            </LumaCard>
          </div>

          <div class="tpl-acct-grid tpl-acct-grid--even">
            <LumaCard variant="default" padding="none" class="tpl-acct-card">
              <div class="tpl-acct-card-head">
                <div><div class="card__title"><LumaIcon name="lock" />修改登录密码</div><p class="card__desc">建议使用至少 12 位、包含大小写字母与数字的组合，并定期更换。</p></div>
              </div>
              <div class="tpl-acct-form tpl-acct-password-form">
                <div class="field">
                  <span class="field__label">当前密码</span>
                  <LumaInput v-model="passwordForm.current" type="password" leading-icon="lock" placeholder="输入当前密码" aria-label="当前密码" />
                </div>
                <div class="tpl-form-grid">
                  <div class="field">
                    <span class="field__label">新密码</span>
                    <LumaInput v-model="passwordForm.next" type="password" placeholder="输入新的登录密码" aria-label="新密码" />
                  </div>
                  <div class="field">
                    <span class="field__label">确认新密码</span>
                    <LumaInput v-model="passwordForm.confirm" type="password" placeholder="再次输入新密码" aria-label="确认新密码" />
                  </div>
                </div>
              </div>
              <div class="tpl-acct-card-foot">
                <span>更新后需在全部设备重新登录</span>
                <LumaButton icon="check" @click="updatePassword">更新密码</LumaButton>
              </div>
            </LumaCard>

            <LumaCard variant="default" padding="none" class="tpl-acct-card">
              <div class="tpl-acct-card-head">
                <div><div class="card__title"><LumaIcon name="monitor" />登录设备</div><p class="card__desc">以下设备最近 30 天内登录过你的工作区。</p></div>
                <LumaButton variant="ghost" class="tpl-acct-btn-sm" @click="signOutAll">全部下线</LumaButton>
              </div>
              <div class="tpl-acct-list tpl-acct-devices">
                <div v-for="device in devices" :key="device.id" class="tpl-acct-device">
                  <span class="icon-tile" :data-tone="device.tone"><LumaIcon :name="device.icon" /></span>
                  <div class="tpl-acct-row__main">
                    <b>{{ device.title }}<LumaBadge v-if="device.current" tone="green" dot>当前设备</LumaBadge></b>
                    <span>{{ device.meta }}</span>
                  </div>
                  <LumaIconButton v-if="device.current" icon="more-horizontal" label="更多操作" />
                  <LumaButton v-else variant="ghost" class="tpl-acct-btn-sm" @click="signOutDevice(device.id)">下线</LumaButton>
                </div>
                <div v-if="devices.length === 1" class="tpl-agenda__empty">
                  <LumaIcon name="monitor" /><b>仅保留当前设备</b><span>其他设备均已下线。</span>
                </div>
              </div>
            </LumaCard>
          </div>
        </template>

        <!-- 账单与套餐 -->
        <template v-else>
          <div class="tpl-acct-subhead">
            <div><h2>账单与套餐</h2><p>查看当前套餐、使用量与历史发票；团队版支持随时升级或调整席位。</p></div>
          </div>
          <div class="tpl-billing-grid">
            <LumaCard variant="highlight" tone="gold" padding="none">
              <div class="card__head"><div><span class="card__eyebrow">Current plan</span><div class="card__title" style="font-size:17px">团队版 · 年付</div><p class="card__desc">下次续费：2026-01-01 · 自动续费已开启</p></div><LumaBadge tone="gold" icon="sparkles">立省 20%</LumaBadge></div>
              <div class="kpi__value" style="margin-top:8px">¥159<small style="font-size:12px;color:var(--text-tertiary);font-weight:600"> / 月</small></div>
              <div class="tpl-billing-usage">
                <div><span>成员席位</span><b>6 / 10</b></div><LumaProgress :value="60" tone="gold" />
                <div><span>本月曝光量</span><b>18.2 万 / 25 万</b></div><LumaProgress :value="73" tone="gold" />
                <div><span>素材存储</span><b>4.8 GB / 20 GB</b></div><LumaProgress :value="24" tone="gold" />
              </div>
              <div class="tpl-head__actions" style="margin-top:14px"><LumaButton variant="outline" icon="card">管理套餐</LumaButton><LumaButton variant="ghost">查看用量明细</LumaButton></div>
            </LumaCard>
            <LumaTableCard
              class="tpl-invoices-card"
              :columns="invoiceColumns"
              icon="card"
              :show-toolbar="false"
              title="发票与账单"
            >
              <LumaDataTable :columns="invoiceColumns" :rows="invoices" :show-header="false" :searchable="false" :selectable="false">
                <template #cell-amount="{ row }"><span class="cell-num">{{ row.amount }}</span></template>
                <template #cell-status="{ row }"><LumaBadge :tone="String(row.tone)" dot>{{ row.status }}</LumaBadge></template>
              </LumaDataTable>
            </LumaTableCard>
          </div>
        </template>
      </div>
    </LumaCard>

    <LumaModal v-model:open="inviteOpen" title="邀请成员加入团队" description="输入邮箱并选择角色，对方将收到加入「灵犀工作室」的邀请邮件。" icon="users" size="sm">
      <div class="field"><label class="field__label" for="team-invite-email">成员邮箱</label><LumaInput id="team-invite-email" v-model="inviteEmail" type="email" placeholder="name@company.com" leading-icon="mail" /></div>
      <div class="field" style="margin-top:12px"><span class="field__label">成员角色</span><LumaSelect v-model="inviteRole" :options="inviteRoleOptions" aria-label="成员角色" /></div>
      <template #footer="{ close }"><LumaButton variant="ghost" @click="close">取消</LumaButton><LumaButton icon="send" @click="sendInvite">发送邀请</LumaButton></template>
    </LumaModal>
  </div>
</template>
