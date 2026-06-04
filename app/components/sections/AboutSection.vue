<script setup lang="ts">
const { locale } = useSiteLocale();

const copy = computed(() => {
  const content = {
    es: {
      eyebrow: "Sobre mí",
      title: "Apoyo técnico senior sin la fricción de una gran agencia.",
      paragraphs: [
        'Soy ingeniero de software full stack/backend con experiencia construyendo <span class="text-highlight-light">soluciones reales de negocio</span>: APIs, microservicios, automatizaciones, plataformas SaaS, integraciones, dashboards y arquitectura escalable.',
        'Trabajo directamente contigo para entender el problema, <span class="text-highlight-light">conectar tecnología con necesidades empresariales</span> y convertir ideas o procesos manuales en software funcional. Puedo integrarme como <span class="text-highlight-light">apoyo técnico senior</span> para acelerar decisiones y ejecución.',
        'Mi enfoque es honesto: <span class="text-highlight-light">soy consultor independiente</span>, no una gran agencia. Eso significa comunicación directa, foco en lo importante y responsabilidad clara sobre cada entrega.',
      ],
    },
    en: {
      eyebrow: "About",
      title: "Senior technical support without the friction of a large agency.",
      paragraphs: [
        'I am a full stack/backend software engineer with experience building <span class="text-highlight-light">real business solutions</span>: APIs, microservices, automations, SaaS platforms, integrations, dashboards, and scalable architecture.',
        'I work directly with you to understand the problem, <span class="text-highlight-light">connect technology with business needs</span>, and turn ideas or manual processes into working software. I can join as <span class="text-highlight-light">senior technical support</span> to accelerate decisions and execution.',
        'My approach is honest: <span class="text-highlight-light">I am an independent consultant</span>, not a large agency. That means direct communication, focus on what matters, and clear ownership of each delivery.',
      ],
    },
  };

  return content[locale.value];
});
</script>

<template>
  <section
    id="sobre-mi"
    class="border-y border-line bg-ink py-20 text-white sm:py-28 dark:border-white/10"
  >
    <div
      class="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
    >
      <div>
        <p
          class="text-sm font-semibold uppercase tracking-[0.18em] text-brand-success"
        >
          {{ copy.eyebrow }}
        </p>
        <h2 class="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
          {{ copy.title }}
        </h2>
      </div>

      <div class="space-y-5 text-base leading-8 text-white/74">
        <p
          v-for="paragraph in copy.paragraphs"
          :key="paragraph"
          v-html="paragraph"
        />
      </div>
    </div>
  </section>
</template>
