import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/auth": {
        target: "http://10.10.10.7:8000/api",
        changeOrigin: true,
        secure: false,
      },
      "/orders": {
        target: "http://10.10.10.7:8000/api",
        changeOrigin: true,
        secure: false,
      },
      "/users/index": {
        target: "http://10.10.10.7:8000/api",
        changeOrigin: true,
        secure: false,
      },
      "/my-sheet-data": {
        target: "http://10.10.10.7:8000/api",
        changeOrigin: true,
        secure: false,
      },
      "/my-sheet-order?order_id=": {
        target: "http://10.10.10.7:8000/api",
        changeOrigin: true,
        secure: false,
      },
      "/my-sheet-data?sheet_id=": {
        target: "http://10.10.10.7:8000/api",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
