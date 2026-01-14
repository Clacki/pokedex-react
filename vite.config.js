/** @format */

// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "docs",
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          const parts = id.split("node_modules/")[1].split("/");

          // @scope/pkg 처리
          const pkg = parts[0].startsWith("@") ? `${parts[0]}/${parts[1]}` : parts[0];

          // 파일명 안전하게
          const safe = pkg.replaceAll("@", "").replaceAll("/", "_");

          return `vendor_${safe}`;
        },
      },
    },
  },
});
