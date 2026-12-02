import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/*
  base: "./"  → hasil `npm run build` bisa disajikan dari subfolder mana pun
                (GitHub Pages proyek, folder /website/, atau dibuka langsung).
  port 5180   → sengaja bukan 5173 agar tidak bentrok dengan `spj-frontend`.
*/
export default defineConfig({
  base: "./",
  plugins: [tailwindcss(), react()],
  server: { port: 5180, host: true, open: false },
  build: { outDir: "dist", assetsDir: "assets", cssCodeSplit: false, target: "es2020" }
});
