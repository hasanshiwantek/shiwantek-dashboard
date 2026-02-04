import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/auth": {
        target: "operations.advertsedge.com/api",
        changeOrigin: true,
        secure: false,
      },
      "/orders": {
        target: "operations.advertsedge.com/api",
        changeOrigin: true,
        secure: false,
      },
      "/users/index": {
        target: "operations.advertsedge.com/api",
        changeOrigin: true,
        secure: false,
      },
      "/my-sheet-data": {
        target: "operations.advertsedge.com/api",
        changeOrigin: true,
        secure: false,
      },
      "/my-sheet-order?order_id=": {
        target: "operations.advertsedge.com/api",
        changeOrigin: true,
        secure: false,
      },
      "/my-sheet-data?sheet_id=": {
        target: "operations.advertsedge.com/api",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
