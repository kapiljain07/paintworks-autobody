import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5178,
    strictPort: true,
    proxy: {
      "/api": {
        target: "http://localhost:5001",
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: "dist",
    // Source maps disabled in prod so original code isn't shipped to browsers.
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
    // Esbuild minifier strips console.* and debugger statements from production
    // bundles — prevents accidental leakage of debug info or PII.
    minify: "esbuild",
    target: "es2020",
  },
  esbuild: {
    drop: ["console", "debugger"],
    legalComments: "none",
  },
});
