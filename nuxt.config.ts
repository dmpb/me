import { defineNuxtConfig } from "nuxt/config";
import tailwindcss from "@tailwindcss/vite";

const url = "https://dmpb.github.io/me";
const gaId = "G-BR27DERQBP";

export default defineNuxtConfig({
  compatibilityDate: "2026-03-14",

  app: {
    baseURL: "/me/",
    head: {
      htmlAttrs: {
        lang: "es",
      },
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/me/favicon.svg" },
        { rel: "icon", type: "image/x-icon", href: "/me/favicon.ico", sizes: "32x32" },
        { rel: "apple-touch-icon", href: "/me/apple-touch-icon.png" },
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "/me/fonts/archivo-latin-wdth.woff2",
          crossorigin: "anonymous",
        },
      ],
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "format-detection", content: "telephone=no" },
        { name: "author", content: "Daniel Marcelo Espinoza Ponce" },
        { name: "theme-color", content: "#14284a" },
      ],

      script: [
        // Aplica el tema guardado antes del primer pintado para evitar el destello.
        {
          innerHTML: `(function(){try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',s==='light'||s==='dark'?s:d);}catch(e){}})();`,
          tagPosition: "head",
        },
        // Google Analytics se carga después del evento load para no competir con el contenido.
        {
          innerHTML: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');window.addEventListener('load',function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${gaId}';document.head.appendChild(s);});`,
        },
      ],
    },
  },

  runtimeConfig: {
    public: {
      siteUrl: url,
    },
  },

  css: ["~/assets/css/main.css"],

  modules: ["@nuxt/content", "@nuxt/image"],

  content: {
    build: {
      markdown: {
        // Los bloques de código usan el fondo azul marino del sitio en ambos temas.
        highlight: { theme: "github-dark-default" },
      },
    },
  },

  // Las imágenes de public/ se optimizan al generar el sitio (WebP, varios tamaños).
  image: {
    quality: 80,
  },

  vite: {
    plugins: [tailwindcss()],
  },

  nitro: {
    preset: "github_pages",
    prerender: {
      routes: ["/sitemap.xml"],
    },
  },
});
