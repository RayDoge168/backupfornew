import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Finnix/",   // ✅ 這裡要等於 repo 名稱
});
