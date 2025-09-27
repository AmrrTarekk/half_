import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import flowbiteReact from "flowbite-react/plugin/vite";
import path from "path";
import svgr from "vite-plugin-svgr";

export default defineConfig({
  plugins: [react(), flowbiteReact(), svgr()],
  resolve: {
    alias: {
      "@assets": path.resolve(__dirname, "src/assets"),
      "@components": path.resolve(__dirname, "src/components"),
      "@features": path.resolve(__dirname, "src/features"),
      "@firebaseInit": path.resolve(__dirname, "src/firebaseInit"),
      "@helpers": path.resolve(__dirname, "src/helpers"),
      "@hooks": path.resolve(__dirname, "src/hooks"),
      "@layouts": path.resolve(__dirname, "src/layouts"),
      "@pages": path.resolve(__dirname, "src/pages"),
      "@routers": path.resolve(__dirname, "src/routers"),
      "@routes": path.resolve(__dirname, "src/routes"),
      "@redux": path.resolve(__dirname, "src/redux"),
      "@store": path.resolve(__dirname, "src/redux/store"),
      "@utils": path.resolve(__dirname, "src/utils"),
      "@validation": path.resolve(__dirname, "src/validation"),
      "@HOC": path.resolve(__dirname, "src/HOC"),
      "@lib": path.resolve(__dirname, "src/lib"),
    },
  },
  build: {
    outDir: "./build_panel",
    // chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            return id
              .toString()
              .split("node_modules/")[1]
              .split("/")[0]
              .toString();
          }
        },
        assetFileNames: (assetInfo) => {
          let extType = assetInfo?.name?.split(".").at(1);
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType || "")) {
            extType = "img";
          }
          return `static/build_panel/${extType}/[name]-[hash][extname]`;
        },
        chunkFileNames: "static/build_panel/js/[name]-[hash].js",
        entryFileNames: "static/build_panel/js/[name]-[hash].js",
      },
    },
  },
});
