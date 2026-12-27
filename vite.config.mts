import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command, mode }) => {
  const environment = loadEnv(mode, process.cwd(), "");
  if (command === "build" && !environment.VITE_API_BASE_URL) {
    throw new Error(
      "VITE_API_BASE_URL is required for production builds. Set it to the deployed API base, such as https://api.example.com/api/v1.",
    );
  }

  return {
    plugins: [react()],
    test: {
      environment: "jsdom",
      globals: true,
      setupFiles: ["./src/setupTests.ts"],
      clearMocks: true,
      restoreMocks: true,
      unstubGlobals: true,
    },
  };
});
