import { defineConfig } from "vite";

export default defineConfig({
  build: {
    target: "chrome120",
    // Manifest V3 content scripts run as classic scripts in an isolated world.
    lib: {
      entry: "src/main.ts",
      name: "JsonFormatter",
      formats: ["iife"],
      fileName: () => "viewer.js",
      cssFileName: "viewer",
    },
  },
});
