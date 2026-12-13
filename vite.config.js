import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "~": resolve(__dirname, "./node_modules/"),
      core: resolve(__dirname, "../../themes/core/assets/js/"),
      vue: "@vue/compat"
    }
  },
  build: {
    manifest: "manifest.json",
    outDir: "staticAssets",
    rollupOptions: {
      output: {
        manualChunks: {
          echarts: ["echarts", "zrender"]
        }
      },
      input: {
        "js/config" : resolve(__dirname,"assets/js/config.js"),
        "js/hintpoint" : resolve(__dirname,"assets/js/hintpoint.js"),
      }
    }
  },
  
});
