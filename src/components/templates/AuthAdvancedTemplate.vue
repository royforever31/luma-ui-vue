<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaSegmented from "@/components/ui/LumaSegmented.vue";
import LumaInput from "@/components/form/LumaInput.vue";
import LumaCheckbox from "@/components/form/LumaCheckbox.vue";
import LumaForm from "@/components/form/LumaForm.vue";
import LumaFormItem from "@/components/form/LumaFormItem.vue";
import type { FormRule } from "@/components/form/formContext";
import { showToast } from "@/composables/toast";

const mode = ref("login");
const modes = [
  { value: "login", label: "登录" },
  { value: "register", label: "注册" },
  { value: "forgot", label: "找回密码" },
  { value: "otp", label: "验证码" }
];
const loading = ref(false);
const remember = ref(true);
const agree = ref(false);
const resetSent = ref(false);
const otp = ref(["", "", "", "", "", ""]);
const otpRefs = ref<HTMLInputElement[]>([]);
const countdown = ref(60);
let timer: number | undefined;
const login = reactive({ email: "linxia@luma.app", password: "luma-2026" });
const register = reactive({ name: "", email: "", password: "" });
const loginRules: Record<string, FormRule[]> = {
  email: [{ required: true, message: "请输入工作邮箱" }, { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "邮箱格式不正确" }],
  password: [{ required: true, message: "请输入密码" }, { min: 6, message: "密码至少 6 位" }]
};
const registerRules: Record<string, FormRule[]> = {
  name: [{ required: true, message: "请输入姓名" }],
  email: [{ required: true, message: "请输入工作邮箱" }, { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "邮箱格式不正确" }],
  password: [{ required: true, message: "请设置密码" }, { min: 8, message: "密码至少 8 位" }]
};
const forgotRules: Record<string, FormRule[]> = {
  email: [{ required: true, message: "请输入注册邮箱" }, { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "邮箱格式不正确" }]
};
const forgot = reactive({ email: "" });
const loginRef = ref<InstanceType<typeof LumaForm> | null>(null);
const registerRef = ref<InstanceType<typeof LumaForm> | null>(null);
const forgotRef = ref<InstanceType<typeof LumaForm> | null>(null);
const otpValue = computed(() => otp.value.join(""));

function submitLogin() {
  if (!loginRef.value?.validate()) return;
  loading.value = true;
  window.setTimeout(() => { loading.value = false; showToast({ title: "登录成功", message: "欢迎回来，林夏。", tone: "green" }); }, 500);
}
function submitRegister() {
  if (!registerRef.value?.validate()) return;
  if (!agree.value) { showToast({ title: "请先同意服务条款", message: "注册前需要勾选服务协议与隐私政策。", tone: "gold" }); return; }
  loading.value = true;
  window.setTimeout(() => { loading.value = false; mode.value = "otp"; showToast({ title: "验证码已发送", message: `已向 ${register.email} 发送 6 位验证码。`, tone: "brand" }); startCountdown(); }, 500);
}
function submitForgot() {
  if (!forgotRef.value?.validate()) return;
  resetSent.value = true;
  showToast({ title: "重置链接已发送", message: "请查收邮箱中的密码重置邮件。", tone: "green" });
}
function startCountdown() {
  countdown.value = 60;
  window.clearInterval(timer);
  timer = window.setInterval(() => { countdown.value -= 1; if (countdown.value <= 0) { window.clearInterval(timer); countdown.value = 0; } }, 1000);
}
function onOtpInput(index: number, event: Event) {
  const value = (event.target as HTMLInputElement).value.replace(/\D/g, "").slice(-1);
  otp.value[index] = value;
  if (value && index < 5) otpRefs.value[index + 1]?.focus();
}
function onOtpKeydown(index: number, event: KeyboardEvent) {
  if (event.key === "Backspace" && !otp.value[index] && index > 0) otpRefs.value[index - 1]?.focus();
}
function submitOtp() {
  if (otpValue.value.length < 6) { showToast({ title: "请输入完整验证码", message: "验证码为 6 位数字。", tone: "gold" }); return; }
  showToast({ title: "验证成功", message: "账号已激活，欢迎加入 Luma。", tone: "green" });
}
function resend() { if (countdown.value > 0) return; startCountdown(); showToast({ title: "验证码已重新发送", message: "请查收最新邮件。", tone: "brand" }); }
function sso(provider: string) { showToast({ title: `${provider} 登录`, message: "演示环境：这里会跳转到企业身份提供商。", tone: "brand" }); }
</script>

<template>
  <div class="tpl-auth-advanced">
    <div class="tpl-auth-advanced__brand">
      <div class="tpl-auth-advanced__copy">
        <span class="eyebrow">Luma Workspace</span>
        <h2>把日常的投放，<br>变成可复用的增长系统。</h2>
        <p>登录后继续管理素材、排期与数据看板；支持企业 SSO、通行密钥与两步验证。</p>
        <ul>
          <li><LumaIcon name="check" /> 6 套主色与深浅主题实时同步</li>
          <li><LumaIcon name="check" /> 日期时间、上传、表格与报表一体化</li>
          <li><LumaIcon name="check" /> 企业级权限与审计日志</li>
        </ul>
      </div>
      <div class="tpl-auth-advanced__quote">
        <p>“从周报摘要到投放执行，团队的每个动作都在同一套柔光语言里流转。”</p>
        <span><span class="avatar avatar--sm avatar--round avatar--solid" data-tone="brand">林</span> 林夏 · 投放策略负责人</span>
      </div>
    </div>

    <div class="tpl-auth-advanced__panel">
      <div class="card tpl-auth-card">
        <div class="tpl-auth-card__head"><span class="brand-mark brand-mark--sm" aria-hidden="true"><LumaIcon name="sparkles" /></span><div><b>欢迎来到 Luma</b><span>选择一种方式继续使用工作台</span></div></div>
        <LumaSegmented v-model="mode" :options="modes" fill aria-label="账号操作" class="tpl-auth-mode" />

        <template v-if="mode === 'login'">
          <div class="tpl-sso-row">
            <LumaButton variant="outline" icon="shield" @click="sso('企业 SSO')">企业 SSO</LumaButton>
            <LumaButton variant="outline" icon="lock" @click="sso('通行密钥')">通行密钥</LumaButton>
          </div>
          <div class="auth-divider">或使用工作邮箱登录</div>
          <LumaForm ref="loginRef" :model="login" :rules="loginRules" aria-label="登录">
            <LumaFormItem prop="email" label="工作邮箱" required><LumaInput v-model="login.email" type="email" leading-icon="mail" placeholder="name@company.com" /></LumaFormItem>
            <LumaFormItem prop="password" label="密码" required><LumaInput v-model="login.password" password leading-icon="lock" placeholder="请输入密码" /></LumaFormItem>
            <div class="tpl-auth-row"><LumaCheckbox v-model="remember">记住这台设备</LumaCheckbox><LumaButton variant="link" @click="mode = 'forgot'">忘记密码？</LumaButton></div>
            <LumaButton block :loading="loading" icon-right="arrow-right" @click="submitLogin">登录工作台</LumaButton>
          </LumaForm>
          <p class="auth-foot">还没有账号？<LumaButton variant="link" @click="mode = 'register'">免费试用 14 天</LumaButton></p>
        </template>

        <template v-else-if="mode === 'register'">
          <LumaForm ref="registerRef" :model="register" :rules="registerRules" aria-label="注册">
            <LumaFormItem prop="name" label="姓名" required><LumaInput v-model="register.name" leading-icon="user" placeholder="你的姓名" /></LumaFormItem>
            <LumaFormItem prop="email" label="工作邮箱" required><LumaInput v-model="register.email" type="email" leading-icon="mail" placeholder="name@company.com" /></LumaFormItem>
            <LumaFormItem prop="password" label="设置密码" required hint="至少 8 位，建议包含字母与数字"><LumaInput v-model="register.password" password leading-icon="lock" placeholder="设置登录密码" /></LumaFormItem>
            <LumaCheckbox v-model="agree">我已阅读并同意 <a href="#terms" class="tpl-inline-link">服务条款</a> 与隐私政策</LumaCheckbox>
            <LumaButton block :loading="loading" icon-right="arrow-right" @click="submitRegister">创建账号</LumaButton>
          </LumaForm>
          <p class="auth-foot">已有账号？<LumaButton variant="link" @click="mode = 'login'">返回登录</LumaButton></p>
        </template>

        <template v-else-if="mode === 'forgot'">
          <div v-if="!resetSent">
            <LumaForm ref="forgotRef" :model="forgot" :rules="forgotRules" aria-label="找回密码">
              <LumaFormItem prop="email" label="注册邮箱" required hint="我们会向该邮箱发送重置密码链接"><LumaInput v-model="forgot.email" type="email" leading-icon="mail" placeholder="name@company.com" /></LumaFormItem>
              <LumaButton block icon="send" @click="submitForgot">发送重置链接</LumaButton>
            </LumaForm>
          </div>
          <div v-else class="tpl-auth-success">
            <span class="icon-tile icon-tile--lg" data-tone="green"><LumaIcon name="mail" /></span>
            <b>重置邮件已发送</b><p>请前往 <strong>{{ forgot.email }}</strong> 查收邮件，链接 30 分钟内有效。</p>
            <LumaButton variant="outline" @click="resetSent = false; forgot.email = ''">重新填写邮箱</LumaButton>
          </div>
          <p class="auth-foot"><LumaButton variant="link" @click="mode = 'login'">返回登录</LumaButton></p>
        </template>

        <template v-else>
          <div class="tpl-otp-head"><b>输入 6 位验证码</b><span>验证码已发送至 {{ register.email || "你的工作邮箱" }}</span></div>
          <div class="tpl-otp-row">
            <input v-for="(digit, index) in otp" :key="index" :ref="(el) => { if (el) otpRefs[index] = el as HTMLInputElement; }" class="input tpl-otp-input" type="text" inputmode="numeric" maxlength="1" :value="digit" :aria-label="`验证码第 ${index + 1} 位`" @input="onOtpInput(index, $event)" @keydown="onOtpKeydown(index, $event)">
          </div>
          <div class="tpl-otp-actions"><span>没有收到？</span><LumaButton variant="link" :disabled="countdown > 0" @click="resend">{{ countdown > 0 ? `${countdown}s 后重新发送` : "重新发送验证码" }}</LumaButton></div>
          <LumaButton block icon="check" @click="submitOtp">验证并继续</LumaButton>
          <p class="auth-foot"><LumaButton variant="link" @click="mode = 'login'">返回登录</LumaButton></p>
        </template>
      </div>
    </div>

  </div>
</template>
