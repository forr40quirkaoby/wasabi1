import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import vercel from "./vercel.json" with { type: "json" };

const routeRules = Object.fromEntries(
  vercel.headers.map(({ source, headers }) => [
    source.replace("(.*)", "**"),
    { headers: Object.fromEntries(headers.map(({ key, value }) => [key, value])) },
  ]),
);

export default defineConfig(({ command }) => ({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    dedupe: ["react", "react-dom"],
  },
  css: { transformer: "lightningcss" },
  server: { port: 8080 },
  build: {
    sourcemap: false,
    minify: true,
    rolldownOptions: {
      output: {
        entryFileNames: "assets/[hash].js",
        chunkFileNames: "assets/[hash].js",
        assetFileNames: ({ names }) =>
          names.some((name) => /\.(png|webp|svg)$/.test(name))
            ? "assets/img/[hash][extname]"
            : "assets/[hash][extname]",
      },
    },
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
    }),
    command === "build" &&
      nitro({
        defaultPreset: "vercel",
        compatibilityDate: "2026-12-01",
        routeRules,
      }),
    react(),
  ],
}));
