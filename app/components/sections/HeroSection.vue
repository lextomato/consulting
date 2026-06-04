<script setup lang="ts">
const { locale } = useSiteLocale();

const copy = computed(() => {
  const content = {
    es: {
      badge: "Disponible para nuevos proyectos",
      title: "Consultor independiente de software",
      titleMuted: "& contractor.",
      description:
        'Ayudo a <span class="text-highlight">empresas, startups y emprendedores</span> a diseñar, construir y automatizar <span class="text-highlight">soluciones web, APIs, integraciones y plataformas SaaS</span> con tecnología moderna.',
      primary: "Agendar una llamada",
      secondary: "Ver servicios",
    },
    en: {
      badge: "Available for new projects",
      title: "Independent software consultant",
      titleMuted: "& contractor.",
      description:
        'I help <span class="text-highlight">companies, startups, and founders</span> design, build, and automate <span class="text-highlight">web products, APIs, integrations, and SaaS platforms</span> with modern technology.',
      primary: "Schedule a call",
      secondary: "View services",
    },
  };

  return content[locale.value];
});
</script>

<template>
  <section
    id="inicio"
    class="relative isolate overflow-hidden bg-cloud dark:bg-ink"
  >
    <InteractiveGridBackground
      image-src="/images/fondo.avif"
      image-alt=""
      image-preload
      image-sizes="100vw"
      overlay-class="bg-white/72 dark:bg-ink/100"
    />

    <div
      class="section-shell grid min-h-[calc(100svh-3.75rem)] place-items-center py-12 text-center sm:py-16"
    >
      <div class="mx-auto max-w-3xl">
        <span
          class="inline-flex items-center gap-2 rounded-md border border-brand-success/20 bg-white/82 px-3 py-2 text-sm font-semibold text-brand-success shadow-soft backdrop-blur dark:bg-white/8"
        >
          <span class="relative flex size-2.5" aria-hidden="true">
            <span
              class="absolute inline-flex size-full animate-ping rounded-full bg-brand-success opacity-55"
            />
            <span
              class="relative inline-flex size-2.5 rounded-full bg-brand-success"
            />
          </span>
          {{ copy.badge }}
        </span>

        <h1
          class="mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-6xl dark:text-white"
        >
          {{ copy.title }}
          <span class="block text-muted"> {{ copy.titleMuted }} </span>
        </h1>

        <p
          class="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg"
          v-html="copy.description"
        />

        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <UButton
            href="#contacto"
            icon="i-lucide-calendar-check"
            class="focus-ring rounded-md bg-brand-success px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-dark"
          >
            {{ copy.primary }}
          </UButton>
          <UButton
            href="#servicios"
            trailing-icon="i-lucide-arrow-down"
            variant="outline"
            class="focus-ring rounded-md border-line bg-white/88 px-5 py-3 text-sm font-semibold text-ink shadow-soft transition hover:-translate-y-0.5 hover:border-brand-dark hover:bg-ember-soft dark:border-white/12 dark:bg-white/8 dark:text-white dark:hover:border-brand-success dark:hover:bg-white/12"
          >
            {{ copy.secondary }}
          </UButton>
        </div>
      </div>
    </div>
  </section>
</template>
