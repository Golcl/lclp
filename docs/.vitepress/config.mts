import { defineConfig } from "vitepress";

export default defineConfig({
  title: "LCLP",
  description:
    "一个面向浏览器场景的 TypeScript 工具库，内置拼音检索、数据处理与 DOM 工具。",
  base: process.env.GITHUB_ACTIONS ? "/lclp/" : "/",
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: "指南", link: "/guide/getting-started" },
      { text: "API", link: "/api/" },
    ],
    sidebar: [
      {
        text: "开始使用",
        items: [{ text: "快速开始", link: "/guide/getting-started" }],
      },
      {
        text: "参考",
        items: [{ text: "API 一览", link: "/api/" }],
      },
    ],
    socialLinks: [{ icon: "github", link: "https://github.com/Golcl/lclp" }],
    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2026 Golcl",
    },
    search: {
      provider: "local",
    },
  },
});
