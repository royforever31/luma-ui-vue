import { fileURLToPath, URL } from "node:url";

import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

// 库模式：只打包 src/index.ts 与 lib.css，不复制展示应用的 public/ 资源。
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  },
  build: {
    copyPublicDir: false,
    emptyOutDir: true,
    outDir: "dist",
    sourcemap: false,
    lib: {
      entry: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
      formats: ["es"],
      fileName: () => "index.js",
      cssFileName: "style"
    },
    rollupOptions: {
      external: ["vue", "vue-router", /^vue\//, /^vue-router\//]
    }
  }
});
