// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "Samui",
      favicon: "./public/icon-white-bg.png",
      logo: {
        src: "./src/assets/logo.svg",
      },
      social: [
        {
          icon: "x.com",
          label: "X / Twitter",
          href: "https://x.com/SamuiBuild ",
        },
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/samui-build/samui-wallet",
        },
      ],

      customCss: ["./src/styles/global.css"],
      head: [
        {
          tag: "script",
          attrs: {
            src: "/external-links.js", // 👈 tu script global
            defer: true,
          },
        },
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
