<script setup lang="ts">
const { locale } = useSiteLocale();

const copy = computed(() => {
  const content = {
    es: {
      eyebrow: "Contacto",
      title: "¿Listo para subir al siguiente nivel?",
      description:
        'Hablemos sobre <span class="text-highlight">lo que estás construyendo</span> y encontremos la forma más simple de llevarlo a producción con una <span class="text-highlight-ember">solución clara, escalable y bien integrada</span>.',
      emailSubject: "Proyecto de software",
      whatsappLabel: "Mensaje por WhatsApp",
      whatsappText: "Hola Jhojany, quiero hablar sobre un proyecto de software",
      meta: ["Remoto worldwide", "Respuesta el mismo día", "Web, APIs y SaaS"],
    },
    en: {
      eyebrow: "Contact",
      title: "Ready to move to the next level?",
      description:
        'Let’s talk about <span class="text-highlight">what you are building</span> and find the simplest path to ship it with a <span class="text-highlight-ember">clear, scalable, well-integrated solution</span>.',
      emailSubject: "Software project",
      whatsappLabel: "Message on WhatsApp",
      whatsappText: "Hi Jhojany, I want to talk about a software project",
      meta: ["Remote worldwide", "Same-day reply", "Web, APIs & SaaS"],
    },
  };

  return content[locale.value];
});

const contactLinks = computed(() => [
  {
    icon: "i-lucide-mail",
    label: "jhojaforce@gmail.com",
    href: `mailto:jhojaforce@gmail.com?subject=${encodeURIComponent(copy.value.emailSubject)}`,
    class: "bg-white text-brand-dark hover:bg-white/92 hover:text-brand-dark",
  },
  {
    icon: "i-lucide-message-circle",
    label: copy.value.whatsappLabel,
    href: `https://wa.me/+34653644767?text=${encodeURIComponent(copy.value.whatsappText)}`,
    class: "bg-brand-success text-white hover:bg-[#0f9f70] hover:text-white",
  },
]);
</script>

<template>
  <section id="contacto" class="bg-white py-20 sm:py-28 dark:bg-ink">
    <div class="section-shell flex justify-center">
      <div
        class="relative isolate w-full max-w-3xl overflow-hidden rounded-lg border-2 border-ember bg-ember/10 px-5 py-7 text-center shadow-soft sm:px-8 sm:py-9 lg:w-fit lg:px-10 dark:border-brand-success/50 dark:bg-brand-success/12"
      >
        <div aria-hidden="true" class="absolute inset-0 -z-10" />
        <div aria-hidden="true" class="absolute inset-0 -z-10 opacity-80" />

        <div class="mx-auto max-w-2xl">
          <p
            class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-black/72 dark:text-white/72"
          >
            <UIcon name="i-lucide-send" class="size-4" aria-hidden="true" />
            {{ copy.eyebrow }}
          </p>
          <h5
            class="mx-auto mt-5 max-w-2xl text-lg font-bold leading-tight text-ink sm:text-3xl dark:text-white"
          >
            {{ copy.title }}
          </h5>
          <p
            class="mx-auto mt-5 max-w-2xl text-base leading-7 text-black/78 sm:text-lg dark:text-white/74"
            v-html="copy.description"
          />
        </div>

        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <UButton
            v-for="link in contactLinks"
            :key="link.label"
            :href="link.href"
            :icon="link.icon"
            target="_blank"
            rel="noreferrer"
            class="focus-ring min-h-12 rounded-md px-5 text-sm font-semibold shadow-soft transition hover:-translate-y-0.5"
            :class="link.class"
          >
            {{ link.label }}
          </UButton>
        </div>

        <div
          class="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-black/58 dark:text-white/58"
        >
          <template v-for="(item, index) in copy.meta" :key="item">
            <span>{{ item }}</span>
            <span
              v-if="index < copy.meta.length - 1"
              class="hidden text-black/32 sm:inline dark:text-white/32"
              aria-hidden="true"
            >
              -
            </span>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
