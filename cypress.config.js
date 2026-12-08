import { defineConfig } from "cypress";

// "video: true" records every run in cypress/videos.
export default defineConfig({
  video: true,
  e2e: { baseUrl: "http://localhost:5173", supportFile: false },
});
