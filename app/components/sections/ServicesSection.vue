<script setup lang="ts">
const { locale } = useSiteLocale();

const copy = computed(() => {
  const content = {
    es: {
      eyebrow: "Servicios",
      title:
        'Software práctico para <span class="text-highlight-ember">problemas reales de negocio.</span>',
      description:
        'Trabajo directamente contigo para convertir <span class="text-highlight">necesidades operativas</span>, ideas de producto o integraciones pendientes en <span class="text-highlight">soluciones funcionales</span>.',
      services: [
        {
          icon: "i-lucide-layout-dashboard",
          title: "Desarrollo de plataformas web y SaaS",
          description:
            'Construyo <span class="text-highlight">productos web mantenibles</span> que conectan operaciones, datos y usuarios en una experiencia clara.',
          bullets: [
            '<span class="text-highlight">MVPs</span> y productos internos',
            "Dashboards y paneles operativos",
            "Arquitectura preparada para crecer",
          ],
        },
        {
          icon: "i-lucide-plug-zap",
          title: "Backend, APIs e integraciones",
          description:
            'Diseño <span class="text-highlight">servicios backend robustos</span> para conectar sistemas, automatizar flujos y exponer datos de forma segura.',
          bullets: [
            "APIs REST y servicios internos",
            '<span class="text-highlight">Integraciones con terceros</span>',
            "Microservicios y eventos",
          ],
        },
        {
          icon: "i-lucide-workflow",
          title: "Automatización y scraping/ETL",
          description:
            'Transformo <span class="text-highlight">procesos repetitivos o manuales</span> en flujos automatizados con datos listos para tomar decisiones.',
          bullets: [
            "Scraping responsable y pipelines ETL",
            "Procesos programados y alertas",
            '<span class="text-highlight">Limpieza y consolidación de datos</span>',
          ],
        },
        {
          icon: "i-lucide-compass",
          title: "Consultoría técnica y arquitectura",
          description:
            'Aporto <span class="text-highlight">criterio técnico senior</span> para ordenar decisiones, reducir riesgo y destrabar proyectos complejos.',
          bullets: [
            "Revisión de arquitectura",
            "Roadmaps técnicos realistas",
            '<span class="text-highlight">Acompañamiento a equipos y founders</span>',
          ],
        },
      ],
      keywords: [
        "Proyectos de alcance cerrado",
        "Contratos contractor por jornada",
        "Continuidad técnica mensual",
        "Liderazgo técnico fractional",
      ],
    },
    en: {
      eyebrow: "Services",
      title:
        'Practical software for <span class="text-highlight-ember">real business problems.</span>',
      description:
        'I work directly with you to turn <span class="text-highlight">operational needs</span>, product ideas, or pending integrations into <span class="text-highlight">working software</span>.',
      services: [
        {
          icon: "i-lucide-layout-dashboard",
          title: "Web and SaaS platform development",
          description:
            'I build <span class="text-highlight">maintainable web products</span> that connect operations, data, and users in a clear experience.',
          bullets: [
            '<span class="text-highlight">MVPs</span> and internal products',
            "Dashboards and operational panels",
            "Architecture ready to scale",
          ],
        },
        {
          icon: "i-lucide-plug-zap",
          title: "Backend, APIs and integrations",
          description:
            'I design <span class="text-highlight">robust backend services</span> to connect systems, automate flows, and expose data safely.',
          bullets: [
            "REST APIs and internal services",
            '<span class="text-highlight">Third-party integrations</span>',
            "Microservices and events",
          ],
        },
        {
          icon: "i-lucide-workflow",
          title: "Automation and scraping/ETL",
          description:
            'I turn <span class="text-highlight">repetitive or manual processes</span> into automated flows with data ready for decision-making.',
          bullets: [
            "Responsible scraping and ETL pipelines",
            "Scheduled processes and alerts",
            '<span class="text-highlight">Data cleaning and consolidation</span>',
          ],
        },
        {
          icon: "i-lucide-compass",
          title: "Technical consulting and architecture",
          description:
            'I bring <span class="text-highlight">senior technical judgment</span> to organize decisions, reduce risk, and unblock complex projects.',
          bullets: [
            "Architecture review",
            "Realistic technical roadmaps",
            '<span class="text-highlight">Support for teams and founders</span>',
          ],
        },
      ],
      keywords: [
        "Fixed-scope projects",
        "Day-rate contractor contracts",
        "Monthly technical continuity",
        "Fractional technical leadership",
      ],
    },
  };

  return content[locale.value];
});
</script>

<template>
  <section id="servicios" class="bg-white py-20 sm:py-28 dark:bg-ink">
    <div class="section-shell">
      <SectionTitle
        :eyebrow="copy.eyebrow"
        :title="copy.title"
        :description="copy.description"
      />

      <div class="mt-12 grid gap-5 md:grid-cols-2">
        <ServiceCard
          v-for="service in copy.services"
          :key="service.title"
          :icon="service.icon"
          :title="service.title"
          :description="service.description"
          :bullets="service.bullets"
        />
      </div>

      <div
        class="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted dark:text-white/58"
      >
        <template v-for="(item, index) in copy.keywords" :key="item">
          <span>{{ item }}</span>
          <span
            v-if="index < copy.keywords.length - 1"
            class="hidden text-muted/50 sm:inline dark:text-white/32"
            aria-hidden="true"
          >
            /
          </span>
        </template>
      </div>
    </div>
  </section>
</template>
