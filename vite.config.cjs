const { defineConfig } = require("vite");
const path = require("path");
const react = require("@vitejs/plugin-react-swc");
const wasm = require("vite-plugin-wasm");

// https://vitejs.dev/config/
// Note: vite-plugin-node-polyfills removed due to ESM compatibility issues
// If needed, convert this file to ESM (.mjs) or use createRequire
module.exports = defineConfig(({ mode }) => {
  return {
    plugins: [
      react(),
      // nodePolyfills removed - if you need it, convert config to ESM
      wasm(),
    ],
    build: {
      target: "esnext",
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            motion: ['framer-motion'],
          },
        },
      },
    },
    optimizeDeps: {
      exclude: ["@stellar/stellar-xdr-json"],
    },
    define: {
      global: "window",
    },
    server: {
      proxy: {
        "/api": {
          target: "http://localhost:8000",
          changeOrigin: true,
        },
        "/friendbot": {
          target: "http://localhost:8000/friendbot",
          changeOrigin: true,
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
