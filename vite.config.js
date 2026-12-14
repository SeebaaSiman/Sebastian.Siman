import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/Sebastian.Siman/",
  resolve: {
    // también en jsconfig.json para el editor
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
