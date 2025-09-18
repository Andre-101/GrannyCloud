import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Config mínima: transforma JSX y prepara build a /dist
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,  // útil si pruebas desde el móvil en la LAN
    port: 5173
  },
  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false
  }
});
