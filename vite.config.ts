import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ mode, command }) => {
  // Expose server-only values from .env to the SSR process during development.
  for (const [key, value] of Object.entries(loadEnv(mode, process.cwd(), ""))) {
    process.env[key] ??= value;
  }

  return {
    server: { port: 3000 },
    resolve: { dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-query"] },
    plugins: [
      tsconfigPaths(),
      tailwindcss(),
      // src/server.ts wraps the default entry with a readable SSR error page.
      tanstackStart({ server: { entry: "server" } }),
      // Nitro picks the right preset on Vercel / Netlify automatically.
      ...(command === "build" ? [nitro()] : []),
      react(),
    ],
  };
});
