import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Pure logic tests only (variants, selection, prescription, pricing display).
// The "@" alias mirrors jsconfig.json so tested modules can use it too.
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./", import.meta.url)) } },
  test: { include: ["tests/**/*.test.js"], environment: "node" },
});
