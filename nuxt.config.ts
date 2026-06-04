const siteUrl =
  process.env.NUXT_PUBLIC_SITE_URL || "https://jhojanyconsulting.com";

export default defineNuxtConfig({
  compatibilityDate: "2026-05-25",
  srcDir: "app/",
  devtools: { enabled: process.env.NODE_ENV !== "production" },
  modules: ["@nuxt/image", "@nuxtjs/seo", "@nuxt/content", "@nuxt/ui"],
  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      htmlAttrs: {
        lang: "es",
      },
      link: [
        { rel: "canonical", href: siteUrl },
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      ],
      meta: [
        { name: "theme-color", content: "#ffffff" },
        { name: "robots", content: "index, follow" },
      ],
    },
  },
  site: {
    url: siteUrl,
    name: "Jhojany Uzcategui | Consultor independiente de software",
    description:
      "Consultor independiente de software para empresas que necesitan construir, automatizar o mejorar sus plataformas digitales.",
    defaultLocale: "es",
  },
  routeRules: {
    "/": { prerender: true },
    "/blog/**": { prerender: true },
  },
  linkChecker: {
    enabled: false,
  },
  sitemap: {
    zeroRuntime: true,
  },
  ogImage: {
    enabled: false,
    zeroRuntime: true,
  },
  image: {
    provider: "none",
  },
  typescript: {
    strict: true,
    typeCheck: true,
  },
});
