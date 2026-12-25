import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "brasshandoil",
    compatibilityDate: "2024-09-23",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
