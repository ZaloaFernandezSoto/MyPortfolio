// Vite configuration: enables the React plugin and forwards API calls made by the
// client ("/api" and "/auth") to the Express server running on port 5000.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:5000",
      "/auth": "http://localhost:5000",
    },
  },
});
