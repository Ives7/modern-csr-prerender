import { appTools, defineConfig } from "@modern-js/app-tools";
import { routerPlugin } from "@modern-js/plugin-router-v7";
import { ssgPlugin } from "@modern-js/plugin-ssg";
// https://modernjs.dev/en/configure/app/usage
export default defineConfig({
  runtime: {
    router: true,
  },

  html: {
    // disableHtmlFolder: true,
  },
  output: {
    ssg: true,
    // filename: {
    //   html: "index.html",
    // },
    disableTsChecker: true,
    disableInlineRuntimeChunk: true,
    disableInlineRouteManifests: true,
    disableNodePolyfill: true,
    polyfill: "off",
    distPath: {
      html: "",
    },
  },
  performance: {
    chunkSplit: {
      strategy: "split-by-module",
    },
  },
  plugins: [
    ssgPlugin(),
    appTools({
      bundler: "rspack", // Set to 'webpack' to enable webpack
    }),
    routerPlugin(),
  ],
});
