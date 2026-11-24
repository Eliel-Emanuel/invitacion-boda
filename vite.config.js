import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" hace que el sitio funcione tanto en un dominio propio
// como dentro de una subcarpeta (por ejemplo GitHub Pages: usuario.github.io/invitacion).
export default defineConfig({
  base: "./",
  plugins: [react()],
});
