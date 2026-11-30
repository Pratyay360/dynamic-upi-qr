// @ts-check

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import svelte from "@astrojs/svelte";
import vue from "@astrojs/vue";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://dynamic-upi-qr.netlify.app",
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },

  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
    }),
    starlight({
      title: "Dynamic UPI",
      description:
        "Documentation and framework examples for upiqrcode, a privacy-first Rust-to-WASM UPI QR code generator.",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/Pratyay360/upiqrcode",
        },
      ],
      head: [
        {
          tag: "meta",
          attrs: {
            property: "og:image",
            content: "https://dynamic-upi-qr.netlify.app/og-image.png",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:image",
            content: "https://dynamic-upi-qr.netlify.app/og-image.png",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "google-site-verification",
            content: "XKT61aIhupDE6avjx79tlWte0TNbShGJqJut8k8Nw6I",
          },
        },
        {
          tag: "script",
          attrs: { src: "https://www.googletagmanager.com/gtm.js?id=GTM-MDFBXSBD", async: true },
        },
        {
          tag: "script",
          content:
            "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());",
        },
        {
          tag: "script",
          attrs: { type: "text/javascript" },
          content:
            '(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "ziork7olqd");',
        },
      ],
      locales: {
        root: {
          label: "English",
          lang: "en",
        },
      },

      sidebar: [
        {
          label: "Documentation",
          items: [
            { label: "Getting Started", link: "/getting-started" },
            { label: "How to Use", link: "/how-to-use" },
            { label: "UPI QR Format", link: "/upi-format" },
            { label: "Privacy", link: "/privacy" },
            { label: "FAQ", link: "/faq" },
          ],
        },
        {
          label: "Framework Demos",
          items: [
            { label: "React Demo", link: "/react-demo" },
            { label: "Vue Demo", link: "/vue-demo" },
            { label: "Svelte Demo", link: "/svelte-demo" },
            { label: "Plain HTML Demo", link: "/html-demo" },
          ],
        },
        {
          label: "App Pages",
          items: [
            { label: "Overview", link: "/" },
            { label: "React Island", link: "/react" },
            { label: "Vue Island", link: "/vue" },
            { label: "Svelte Island", link: "/svelte" },
            { label: "Plain HTML", link: "/html" },
          ],
        },
      ],
    }),
    react(),
    vue(),
    svelte(),
  ],
});
