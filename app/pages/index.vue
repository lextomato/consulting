<script setup lang="ts">
const { locale } = useSiteLocale();

const siteUrl = "https://jhojanyconsulting.com";

const seo = computed(() => {
  const content = {
    es: {
      title: "Jhojany Uzcategui | Consultor independiente de software",
      description:
        "Ayudo a empresas, startups y emprendedores a diseñar, construir y automatizar soluciones web, APIs, integraciones y plataformas SaaS.",
      jobTitle: "Consultor independiente de software",
      knowsAbout: [
        "Arquitectura de software",
        "APIs",
        "SaaS",
        "Automatización",
        "Microservicios",
        "Cloud",
      ],
      offerName: "Servicios de consultoría de software",
      offers: [
        "Desarrollo de plataformas web y SaaS",
        "Backend, APIs e integraciones",
        "Automatización de procesos y scraping/ETL",
        "Consultoría técnica y arquitectura",
      ],
    },
    en: {
      title: "Jhojany Uzcategui | Independent software consultant",
      description:
        "I help companies, startups, and founders design, build, and automate web products, APIs, integrations, and SaaS platforms.",
      jobTitle: "Independent software consultant",
      knowsAbout: [
        "Software architecture",
        "APIs",
        "SaaS",
        "Automation",
        "Microservices",
        "Cloud",
      ],
      offerName: "Software consulting services",
      offers: [
        "Web and SaaS platform development",
        "Backend, APIs and integrations",
        "Process automation and scraping/ETL",
        "Technical consulting and architecture",
      ],
    },
  };

  return content[locale.value];
});

useSeoMeta({
  title: () => seo.value.title,
  description: () => seo.value.description,
  ogTitle: () => seo.value.title,
  ogDescription: () => seo.value.description,
  ogType: "website",
  ogUrl: siteUrl,
  ogImage: `${siteUrl}/images/consulting-workspace.webp`,
  twitterCard: "summary_large_image",
  twitterTitle: () => seo.value.title,
  twitterDescription: () => seo.value.description,
  twitterImage: `${siteUrl}/images/consulting-workspace.webp`,
});

useHead(() => ({
  titleTemplate: "%s",
  link: [
    { rel: "canonical", href: siteUrl },
    { rel: "alternate", hreflang: "es", href: `${siteUrl}/?lang=es` },
    { rel: "alternate", hreflang: "en", href: `${siteUrl}/?lang=en` },
  ],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Jhojany Uzcategui",
        jobTitle: seo.value.jobTitle,
        url: siteUrl,
        image: `${siteUrl}/images/consulting-workspace.webp`,
        knowsAbout: seo.value.knowsAbout,
        offers: {
          "@type": "OfferCatalog",
          name: seo.value.offerName,
          itemListElement: seo.value.offers,
        },
      }),
    },
  ],
}));
</script>

<template>
  <HeroSection />
  <ServicesSection />
  <ProcessSection />
  <StackSection />
  <AboutSection />
  <ContactSection />
</template>
