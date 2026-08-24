import { sites } from "@openai/sites-vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  publicDir: false,
  plugins: [sites()],
  build: {
    emptyOutDir: false,
    lib: {
      entry: "src/worker.ts",
      formats: ["es"],
      fileName: () => "index.js",
    },
    outDir: "dist/server",
    rollupOptions: {
      output: {
        entryFileNames: "index.js",
      },
    },
  },
});
