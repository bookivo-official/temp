import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const pages = mode === "pages";
  const base = pages ? "/temp/" : "/";
  return {
    root: "src",
    publicDir: "../public",
    base,
    plugins: [react()],
    build: {
      outDir: pages ? "../.pages-build" : "../dist",
      emptyOutDir: true,
      copyPublicDir: !pages,
    },
    experimental: {
      renderBuiltUrl(filename, { type }) {
        if (pages && type === "public") return base + "public/" + filename;
      },
    },
  };
});
