import { createI18n } from "vue-i18n";
import { Lang } from "quasar";
import zhCN from "./locales/zh-CN.json";

export const LOCALES = [
  { value: "en-US", label: "English" },
  { value: "zh-CN", label: "简体中文" },
];

// English is the source language: its strings are the keys, so a missing
// translation falls back to English without an en.json catalogue.
const quasarLangs: Record<string, () => Promise<{ default: unknown }>> = {
  "en-US": () => import("quasar/lang/en-US"),
  "zh-CN": () => import("quasar/lang/zh-CN"),
};

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: localStorage.getItem("locale") || "en-US",
  fallbackLocale: "en-US",
  messages: { "en-US": {}, "zh-CN": zhCN },
});

export async function setLocale(locale: string) {
  i18n.global.locale.value = locale as "en-US" | "zh-CN";
  localStorage.setItem("locale", locale);
  document.documentElement.lang = locale;
  const pack = await quasarLangs[locale]();
  Lang.set(pack.default as never);
}
