import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Portfolio/",
  // Spline is lazy-loaded; pre-bundle it at startup so the dev server
  // never serves it with a separate copy of React.
  optimizeDeps: {
    include: ["@splinetool/react-spline"],
  },
});
