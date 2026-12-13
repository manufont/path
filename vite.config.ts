import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const target = "https://path.manufont.com";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: ["components", "contexts", "helpers", "hooks"].map((dir) => ({
      find: new RegExp(`^${dir}(/|$)`),
      replacement: path.resolve(__dirname, "src", dir) + "$1",
    })),
  },
  server: {
    port: 3000,
    proxy: {
      "/osmt": { target, changeOrigin: true },
      "/valhalla": { target, changeOrigin: true },
      "/photon": { target, changeOrigin: true },
    },
  },
  build: {
    outDir: "build",
    rollupOptions: {
      output: {
        // Give maplibre's worker a .js extension so any server serves it with a JS MIME type
        // (browsers refuse module workers served as application/octet-stream)
        assetFileNames: (asset) =>
          asset.names?.some((n) => n.endsWith(".mjs"))
            ? "assets/[name]-[hash].worker.js"
            : "assets/[name]-[hash][extname]",
      },
    },
  },
});
