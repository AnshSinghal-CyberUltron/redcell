import { t } from "@/i18n";

import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "RedCell",
  version: packageJson.version,
  copyright: `© ${currentYear}, ZeroShield Private Limited. RedCell is based on ARTEX (AGPL-3.0).`,
  meta: {
    title: t("RedCell by ZeroShield — Autonomous Offensive Security Console"),
    description: t("Console for the LLM-driven autonomous penetration testing system"),
  },
};
