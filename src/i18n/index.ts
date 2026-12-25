import { createI18n } from "vue-i18n";
import { Lang } from "quasar";
import zhCN from "./locales/zh-CN.json";
import { t } from "@/i18n";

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

// JS-side translate for strings built outside a component render (dialogs,
// notifications, table columns, module-level constants).
export function t(key: string, args?: unknown[]): string {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const translate = i18n.global.t as any;
  return args ? translate(key, args) : translate(key);
}

export async function applyLocale(locale: string) {
  i18n.global.locale.value = locale as "en-US" | "zh-CN";
  document.documentElement.lang = locale;
  const pack = await quasarLangs[locale]();
  Lang.set(pack.default as never);
}

export async function setLocale(locale: string) {
  localStorage.setItem("locale", locale);
  await applyLocale(locale);
  // strings already built from non-reactive t() calls keep the old language
  // otherwise; a reload is the cheapest way to refresh all of them
  location.reload();
}
