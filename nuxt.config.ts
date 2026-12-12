import { defineNuxtConfig } from "nuxt/config";
import tailwindcss from "@tailwindcss/vite";

const url = "https://dmpb.github.io/me";
const gaId = "G-BR27DERQBP";

export default defineNuxtConfig({
  compatibilityDate: "2026-03-14",
  ssr: false,

  app: {
    baseURL: "/me/",
    head: {
      title: "Daniel Ponce",
      htmlAttrs: {
        lang: "es",
      },
      link: [{ rel: "icon", type: "image/x-icon", href: url + "/favicon.ico" }],
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content: "Hola, me llamo Daniel Ponce",
        },
        { name: "format-detection", content: "telephone=no" },

        { property: "og:title", content: "Daniel Ponce" },
        {
          property: "og:description",
          content:
            "Hola, soy un Desarrollador de Software aposionado en crear productos que las personas realmente amen.",
        },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: url + "/daniel-ponce-profile.jpg" },
      ],

      script: [
        // Aplica el tema guardado antes del primer pintado para evitar el destello.
        {
          innerHTML: `(function(){try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',s==='light'||s==='dark'?s:d);}catch(e){}})();`,
          tagPosition: "head",
        },
        {
          src: `https://www.googletagmanager.com/gtag/js?id=${gaId}`,
          async: true,
        },
        {
          innerHTML: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`,
        },
        {
          src: "https://kit.fontawesome.com/3821d4dff7.js",
          crossorigin: "anonymous",
        },
      ],
    },
  },

  css: ["@/assets/css/main.css", "@/assets/css/animations.css"],

  modules: ["@nuxt/content"],

  vite: {
    plugins: [tailwindcss()],
  },

  nitro: {
    preset: "github_pages",
  },
});
