import { bindings, type CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "simira-site",
    entrypoint: "./dist/server/index.js",
    compatibilityDate: "2026-10-01",
    compatibilityFlags: ["nodejs_compat"],
    assets: { htmlHandling: "drop-trailing-slash" },
    env: { ASSETS: bindings.assets() },
    observability: {
      logs: {
        enabled: true,
        headSamplingRate: 1,
        invocationLogs: true,
        persist: true,
      },
      traces: { enabled: true, headSamplingRate: 1, persist: true },
      issues: { enabled: true },
    },
  },
} satisfies CloudflareConfig;
