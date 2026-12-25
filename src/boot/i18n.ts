import { boot } from "quasar/wrappers";
import { applyLocale, i18n } from "@/i18n";

export default boot(async ({ app }) => {
  app.use(i18n);
  await applyLocale(i18n.global.locale.value);
});
