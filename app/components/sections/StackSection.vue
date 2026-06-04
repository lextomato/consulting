<script setup lang="ts">
type StackTone = "blue" | "cyan" | "violet" | "success";

type StackGroup = {
  icon: string;
  title: string;
  tone: StackTone;
  items: string[];
};

const { locale } = useSiteLocale();

const copy = computed(() => {
  const groups: StackGroup[] = [
    {
      icon: "i-lucide-monitor-smartphone",
      title: "Frontend",
      tone: "cyan",
      items: ["Vue", "Nuxt", "Quasar", "TypeScript", "Tailwind"],
    },
    {
      icon: "i-lucide-server",
      title: "Backend",
      tone: "blue",
      items: ["NestJS", "Java/Spring Boot", "Python/FastAPI", "Node.js"],
    },
    {
      icon: "i-lucide-database",
      title: "Data",
      tone: "success",
      items: ["PostgreSQL", "MySQL", "SQL Server", "Redis", "Pandas"],
    },
    {
      icon: "i-lucide-cloud-cog",
      title: "Cloud & DevOps",
      tone: "violet",
      items: [
        "Docker",
        "GCP",
        "Pub/Sub",
        "Cloud Run",
        "GitHub Actions",
        "Traefik",
      ],
    },
    {
      icon: "i-lucide-git-branch-plus",
      title:
        locale.value === "es"
          ? "Integraciones & Automatización"
          : "Integrations & Automation",
      tone: "success",
      items: [
        "APIs REST",
        "Webhooks",
        "Scraping",
        "ETL",
        locale.value === "es" ? "RPA básico" : "Basic RPA",
      ],
    },
    {
      icon: "i-lucide-sparkles",
      title: "AI",
      tone: "violet",
      items:
        locale.value === "es"
          ? [
              "OpenAI API",
              "Agentes",
              "Clasificación asistida",
              "Automatizaciones",
            ]
          : [
              "OpenAI API",
              "Agents",
              "Assisted classification",
              "Automations",
            ],
    },
  ];

  const content = {
    es: {
      eyebrow: "Stack",
      title:
        'Tecnología moderna, elegida por <span class="text-highlight-ember">impacto y mantenibilidad.</span>',
      description:
        'No se trata de coleccionar herramientas. Se trata de <span class="text-highlight">escoger bien</span> para construir algo que funcione, escale y sea <span class="text-highlight">fácil de operar</span>.',
      groups,
    },
    en: {
      eyebrow: "Stack",
      title:
        'Modern technology, chosen for <span class="text-highlight-ember">impact and maintainability.</span>',
      description:
        'This is not about collecting tools. It is about <span class="text-highlight">choosing well</span> to build something that works, scales, and is <span class="text-highlight">easy to operate</span>.',
      groups,
    },
  };

  return content[locale.value];
});

const toneClasses: Record<StackTone, string> = {
  blue: "bg-brand-blue/10 text-brand-blue dark:bg-brand-blue/16 dark:text-blue-300",
  cyan: "bg-brand-cyan/10 text-brand-cyan dark:bg-brand-cyan/16 dark:text-cyan-300",
  violet:
    "bg-brand-violet/10 text-brand-violet dark:bg-brand-violet/16 dark:text-violet-300",
  success:
    "bg-brand-success/10 text-brand-success dark:bg-brand-success/16 dark:text-brand-success",
};
</script>

<template>
  <section id="stack" class="bg-white py-20 sm:py-28 dark:bg-ink">
    <div class="section-shell">
      <SectionTitle
        :eyebrow="copy.eyebrow"
        :title="copy.title"
        :description="copy.description"
      />

      <div class="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <UCard
          v-for="group in copy.groups"
          :key="group.title"
          as="article"
          variant="soft"
          class="border-2 border-line bg-cloud/55 dark:border-white/10 dark:bg-white/6"
          :ui="{ body: 'p-5 sm:p-5' }"
        >
          <div class="flex items-center gap-3">
            <span
              class="grid size-10 shrink-0 place-items-center rounded-md"
              :class="toneClasses[group.tone]"
            >
              <UIcon :name="group.icon" class="size-5" aria-hidden="true" />
            </span>
            <h3 class="text-base font-semibold text-ink dark:text-white">
              {{ group.title }}
            </h3>
          </div>
          <div class="mt-4 flex flex-wrap gap-2">
            <TechBadge
              v-for="item in group.items"
              :key="item"
              :label="item"
              :tone="group.tone"
            />
          </div>
        </UCard>
      </div>
    </div>
  </section>
</template>
