import { boot } from "quasar/wrappers";
import { i18n, setLocale } from "@/i18n";

export default boot(async ({ app }) => {
  app.use(i18n);
  await setLocale(i18n.global.locale.value);
});
