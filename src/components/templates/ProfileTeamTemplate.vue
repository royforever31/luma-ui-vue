<script setup lang="ts">
import { reactive, ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import LumaAvatar from "@/components/ui/LumaAvatar.vue";
import LumaTabs from "@/components/ui/LumaTabs.vue";
import LumaIconButton from "@/components/ui/LumaIconButton.vue";
import LumaModal from "@/components/overlay/LumaModal.vue";
import LumaForm from "@/components/form/LumaForm.vue";
import LumaFormItem from "@/components/form/LumaFormItem.vue";
import LumaInput from "@/components/form/LumaInput.vue";
import LumaTextarea from "@/components/form/LumaTextarea.vue";
import LumaSelect from "@/components/form/LumaSelect.vue";
import LumaSwitch from "@/components/form/LumaSwitch.vue";
import LumaAvatarUpload from "@/components/form/LumaAvatarUpload.vue";
import LumaDescriptions from "@/components/data/LumaDescriptions.vue";
import LumaTimeline from "@/components/data/LumaTimeline.vue";
import LumaDataTable, { type DataColumn, type DataRow } from "@/components/data/LumaDataTable.vue";
import LumaProgress from "@/components/feedback/LumaProgress.vue";
import type { FormRule } from "@/components/form/formContext";
import { showToast } from "@/composables/toast";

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
const inviteOpen = ref(false);
const inviteEmail = ref("");
const inviteRole = ref("editor");
const inviteRoleOptions = [
  { value: "editor", label: "编辑者", icon: "edit" },
  { value: "admin", label: "管理员", icon: "shield" },
  { value: "viewer", label: "只读成员", icon: "eye" }
];
const security = reactive({ twoFactor: true, loginAlert: true, weeklyDigest: false, sso: true });
const sessions = [
  { title: "MacBook Pro · Chrome", meta: "上海 · 当前设备", time: "正在使用", tone: "green", active: true },
  { title: "iPhone 16 Pro · Luma App", meta: "上海 · 移动端", time: "2 小时前", tone: "blue" },
  { title: "Windows · Edge", meta: "杭州 · 公司网络", time: "昨天 18:40", tone: "gold" }
];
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
const summaryItems = [
  { label: "姓名", value: profile.name || "—" },
  { label: "邮箱", value: profile.email || "—" },
  { label: "职位", value: roleOptions.find((item) => item.value === profile.role)?.label || "—" }
];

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
</script>

<template>
  <div class="tpl-page">
    <header class="tpl-head">
      <div>
        <span class="eyebrow">Settings · 个人中心</span>
        <h1>账号与团队</h1>
        <p>个人资料、团队成员与权限、账号安全和账单套餐的完整设置中心。</p>
      </div>
    </header>

    <section class="card tpl-settings-shell">
      <LumaTabs v-model="tab" :options="tabs" aria-label="设置分区" />
      <div class="tpl-settings-body">
        <template v-if="tab === 'profile'">
          <div class="tpl-profile-grid">
            <div class="card tpl-profile-card">
              <LumaAvatarUpload v-model="avatarUrl" label="个人头像" hint="支持 JPG / PNG，建议 1:1，≤ 2 MB" />
              <div class="tpl-profile-summary">
                <LumaBadge tone="brand" icon="sparkles">团队版成员</LumaBadge>
                <LumaDescriptions :items="summaryItems" />
              </div>
            </div>
            <LumaForm ref="formRef" :model="profile" :rules="rules" aria-label="个人资料">
              <div class="tpl-form-grid">
                <LumaFormItem prop="name" label="姓名" required><LumaInput v-model="profile.name" placeholder="请输入姓名" clearable /></LumaFormItem>
                <LumaFormItem prop="email" label="工作邮箱" required><LumaInput v-model="profile.email" type="email" leading-icon="mail" /></LumaFormItem>
              </div>
              <LumaFormItem prop="role" label="职位"><LumaSelect v-model="profile.role" :options="roleOptions" aria-label="职位" /></LumaFormItem>
              <LumaFormItem prop="bio" label="个人简介" hint="展示在成员列表与评论中"><LumaTextarea v-model="profile.bio" :maxlength="120" /></LumaFormItem>
              <div class="tpl-form-actions"><LumaButton variant="ghost">取消</LumaButton><LumaButton icon="check" @click="saveProfile">保存更改</LumaButton></div>
            </LumaForm>
          </div>
        </template>

        <template v-else-if="tab === 'team'">
          <div class="tpl-team-head">
            <div><b>团队成员 · 6 / 10</b><span>团队版支持最多 10 位成员协作。</span></div>
            <div class="tpl-head__actions"><LumaButton icon="plus" @click="inviteOpen = true">邀请成员</LumaButton></div>
          </div>
          <LumaDataTable :columns="memberColumns" :rows="memberRows" title="成员列表" subtitle="管理成员角色、团队归属与访问状态" :searchable="true" :selectable="false">
            <template #cell-name="{ row }"><span class="owner-cell"><LumaAvatar :name="String(row.initial)" :tone="String(row.tone)" size="sm" /><span class="tpl-member-cell"><b>{{ row.name }}</b><small>{{ row.email }}</small></span></span></template>
            <template #cell-role="{ row }"><LumaBadge :tone="String(row.roleTone)" dot>{{ row.role }}</LumaBadge></template>
            <template #cell-status="{ row }"><LumaBadge :tone="String(row.statusTone)" dot>{{ row.status }}</LumaBadge></template>
            <template #cell-action="{ row }">
              <span class="tpl-row-actions"><LumaIconButton icon="edit" label="编辑成员" /><LumaIconButton v-if="row.id !== 'm1'" icon="trash" label="移除成员" @click="removeMember" /></span>
            </template>
          </LumaDataTable>
          <section class="card tpl-permission-card">
            <LumaDataTable :columns="permissionColumns" :rows="permissionRows" title="角色权限矩阵" subtitle="管理员 / 编辑者 / 只读成员权限对比" :searchable="false" :selectable="false">
              <template #cell-admin="{ row }"><LumaIcon :name="row.admin ? 'check-circle' : 'x'" :class="row.admin ? 'perm-yes' : 'perm-no'" /></template>
              <template #cell-editor="{ row }"><LumaIcon :name="row.editor ? 'check-circle' : 'x'" :class="row.editor ? 'perm-yes' : 'perm-no'" /></template>
              <template #cell-viewer="{ row }"><LumaIcon :name="row.viewer ? 'check-circle' : 'x'" :class="row.viewer ? 'perm-yes' : 'perm-no'" /></template>
            </LumaDataTable>
          </section>
        </template>

        <template v-else-if="tab === 'security'">
          <div class="tpl-settings-grid">
            <div class="card">
              <div class="card__title"><LumaIcon name="shield" />登录与安全</div>
              <div class="switch-row"><div><div class="switch-row__title">两步验证</div><div class="switch-row__desc">登录时要求输入动态验证码</div></div><LumaSwitch v-model="security.twoFactor" label="两步验证" /></div>
              <div class="switch-row"><div><div class="switch-row__title">异地登录提醒</div><div class="switch-row__desc">检测到新设备登录时发送通知</div></div><LumaSwitch v-model="security.loginAlert" label="异地登录提醒" /></div>
              <div class="switch-row"><div><div class="switch-row__title">企业 SSO 登录</div><div class="switch-row__desc">允许通过企业身份提供商登录</div></div><LumaSwitch v-model="security.sso" label="企业 SSO 登录" /></div>
              <div class="switch-row"><div><div class="switch-row__title">每周安全摘要</div><div class="switch-row__desc">每周一发送登录与权限变更摘要</div></div><LumaSwitch v-model="security.weeklyDigest" label="每周安全摘要" /></div>
            </div>
            <div class="card">
              <div class="card__title"><LumaIcon name="monitor" />登录设备</div>
              <LumaTimeline :items="sessions" />
              <LumaButton variant="outline" icon="log-out" data-toast-title="已退出其他设备" data-toast-message="除当前设备外的会话已全部失效。" data-toast-tone="green">退出其他设备</LumaButton>
            </div>
          </div>
        </template>

        <template v-else>
          <div class="tpl-billing-grid">
            <div class="card card--hl" data-tone="gold">
              <div class="card__head"><div><span class="card__eyebrow">Current plan</span><div class="card__title" style="font-size:17px">团队版 · 年付</div><p class="card__desc">下次续费：2026-01-01 · 自动续费已开启</p></div><LumaBadge tone="gold" icon="sparkles">立省 20%</LumaBadge></div>
              <div class="kpi__value" style="margin-top:8px">¥159<small style="font-size:12px;color:var(--text-tertiary);font-weight:600"> / 月</small></div>
              <div class="tpl-billing-usage">
                <div><span>成员席位</span><b>6 / 10</b></div><LumaProgress :value="60" tone="gold" />
                <div><span>本月曝光量</span><b>18.2 万 / 25 万</b></div><LumaProgress :value="73" tone="gold" />
                <div><span>素材存储</span><b>4.8 GB / 20 GB</b></div><LumaProgress :value="24" tone="gold" />
              </div>
              <div class="tpl-head__actions" style="margin-top:14px"><LumaButton variant="outline" icon="card">管理套餐</LumaButton><LumaButton variant="ghost">查看用量明细</LumaButton></div>
            </div>
            <section class="card tpl-invoices-card">
              <LumaDataTable :columns="invoiceColumns" :rows="invoices" title="发票与账单" subtitle="历史账单与发票记录" :searchable="false" :selectable="false">
                <template #cell-amount="{ row }"><span class="cell-num">{{ row.amount }}</span></template>
                <template #cell-status="{ row }"><LumaBadge :tone="String(row.tone)" dot>{{ row.status }}</LumaBadge></template>
              </LumaDataTable>
            </section>
          </div>
        </template>
      </div>
    </section>

    <LumaModal v-model:open="inviteOpen" title="邀请成员加入团队" description="输入邮箱并选择角色，对方将收到加入「灵犀工作室」的邀请邮件。" icon="users" size="sm">
      <div class="field"><label class="field__label" for="team-invite-email">成员邮箱</label><LumaInput id="team-invite-email" v-model="inviteEmail" type="email" placeholder="name@company.com" leading-icon="mail" /></div>
      <div class="field" style="margin-top:12px"><span class="field__label">成员角色</span><LumaSelect v-model="inviteRole" :options="inviteRoleOptions" aria-label="成员角色" /></div>
      <template #footer="{ close }"><LumaButton variant="ghost" @click="close">取消</LumaButton><LumaButton icon="send" @click="sendInvite">发送邀请</LumaButton></template>
    </LumaModal>
  </div>
</template>
