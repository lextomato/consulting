<script setup lang="ts">
const { locale } = useSiteLocale();

const copy = computed(() => {
  const content = {
    es: {
      skip: "Saltar al contenido",
      navLabel: "Principal",
      homeLabel: "Inicio",
      subtitle: "Software consultant",
      cta: "Hablemos",
      backHome: "Volver al inicio",
      footerSubtitle: "Consultor independiente de software",
      navItems: [
        { label: "Servicios", href: "#servicios" },
        { label: "Proceso", href: "#proceso" },
        { label: "Stack", href: "#stack" },
        { label: "Sobre mí", href: "#sobre-mi" },
        { label: "Contacto", href: "#contacto" },
      ],
    },
    en: {
      skip: "Skip to content",
      navLabel: "Primary",
      homeLabel: "Home",
      subtitle: "Software consultant",
      cta: "Let's talk",
      backHome: "Back to home",
      footerSubtitle: "Independent software consultant",
      navItems: [
        { label: "Services", href: "#servicios" },
        { label: "Process", href: "#proceso" },
        { label: "Stack", href: "#stack" },
        { label: "About", href: "#sobre-mi" },
        { label: "Contact", href: "#contacto" },
      ],
    },
  };

  return content[locale.value];
});

const footerLinks = computed(() => [
  {
    label: "LinkedIn",
    icon: "i-lucide-linkedin",
    href: "https://www.linkedin.com/in/jhojanyuzcategui/",
  },
  {
    label: "Email",
    icon: "i-lucide-mail",
    href: `mailto:jhojaforce@gmail.com?subject=${encodeURIComponent(
      locale.value === "es" ? "Proyecto de software" : "Software project",
    )}`,
  },
  {
    label: "GitHub",
    icon: "i-lucide-github",
    href: "https://github.com/lextomato/",
  },
]);

const currentYear = new Date().getFullYear();

useHead(() => ({
  htmlAttrs: {
    lang: locale.value,
  },
}));
</script>

<template>
  <div
    class="min-h-screen bg-white text-ink antialiased dark:bg-ink dark:text-white"
  >
    <a
      href="#contenido"
      class="focus-ring fixed left-4 top-4 z-50 -translate-y-20 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition focus-visible:translate-y-0 dark:bg-white dark:text-ink"
    >
      {{ copy.skip }}
    </a>

    <header
      class="sticky top-0 z-40 border-b border-line/80 bg-white/88 backdrop-blur-xl dark:border-white/10 dark:bg-ink/88"
    >
      <nav
        class="section-shell flex h-15 items-center justify-between gap-4"
        :aria-label="copy.navLabel"
      >
        <a
          href="#inicio"
          class="focus-ring flex items-center gap-3 rounded-md"
          :aria-label="copy.homeLabel"
        >
          <span
            class="grid size-10 place-items-center rounded-md bg-ink text-sm font-bold tracking-wide text-white dark:bg-white dark:text-ink"
          >
            JU
          </span>
          <span
            class="hidden text-sm font-semibold leading-tight text-ink sm:block dark:text-white"
          >
            Jhojany Uzcategui
            <span class="block font-normal text-muted">{{
              copy.subtitle
            }}</span>
          </span>
        </a>

        <div class="hidden items-center gap-7 lg:flex">
          <a
            v-for="item in copy.navItems"
            :key="item.href"
            :href="item.href"
            class="focus-ring rounded-md text-sm font-medium text-muted transition hover:text-ink dark:hover:text-white"
          >
            {{ item.label }}
          </a>
        </div>

        <div class="flex items-center gap-2">
          <ColorModeToggle />
          <LocaleSelect />
          <UButton
            href="#contacto"
            icon="i-lucide-send"
            class="focus-ring hidden rounded-md bg-brand-dark px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-success sm:inline-flex dark:bg-brand-success dark:hover:bg-white dark:hover:text-ink"
          >
            {{ copy.cta }}
          </UButton>
        </div>
      </nav>
    </header>

    <main id="contenido">
      <slot />
    </main>

    <footer
      class="border-t border-line/80 bg-white dark:border-white/10 dark:bg-ink"
    >
      <div
        class="section-shell flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between"
      >
        <a
          href="#inicio"
          class="focus-ring flex w-fit items-center gap-3 rounded-md"
          :aria-label="copy.backHome"
        >
          <span
            class="grid size-8 place-items-center rounded-md bg-ink text-xs font-bold tracking-wide text-white dark:bg-white dark:text-ink"
          >
            JU
          </span>
          <span class="leading-tight">
            <span class="block text-sm font-semibold text-ink dark:text-white">
              Jhojany Uzcategui
            </span>
            <span class="block text-xs text-muted">
              {{ copy.footerSubtitle }}
            </span>
          </span>
        </a>

        <div
          class="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-muted sm:justify-end"
        >
          <div class="flex items-center gap-3">
            <a
              v-for="link in footerLinks"
              :key="link.href"
              :href="link.href"
              :aria-label="link.label"
              target="_blank"
              class="focus-ring rounded-md text-muted transition hover:text-ink dark:hover:text-white"
            >
              <UIcon :name="link.icon" class="size-4" aria-hidden="true" />
            </a>
          </div>

          <p class="font-mono text-[11px] text-muted">
            &copy; {{ currentYear }} Jhojany Uzcategui
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>
