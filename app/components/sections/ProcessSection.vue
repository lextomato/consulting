<script setup lang="ts">
const { locale } = useSiteLocale();

const copy = computed(() => {
  const content = {
    es: {
      eyebrow: "Proceso",
      title:
        'Claridad desde la primera conversación hasta <span class="text-highlight-ember">la entrega.</span>',
      description:
        'El objetivo es trabajar con <span class="text-highlight">foco, trazabilidad y decisiones técnicas</span> que puedas entender y defender.',
      steps: [
        {
          icon: "i-lucide-search-check",
          value: 0,
          number: "01",
          title: "Descubrimiento",
          content:
            'Aterrizamos <span class="text-highlight">el problema, el contexto de negocio</span>, los sistemas actuales y el resultado que realmente importa.',
        },
        {
          icon: "i-lucide-drafting-compass",
          value: 1,
          number: "02",
          title: "Diseño técnico",
          content:
            'Defino una solución comprensible: <span class="text-highlight">alcance, arquitectura, riesgos y prioridades</span>, con una ruta clara de implementación.',
        },
        {
          icon: "i-lucide-code-2",
          value: 2,
          number: "03",
          title: "Construcción iterativa",
          content:
            'Desarrollo en <span class="text-highlight">ciclos cortos</span>, con entregables visibles y decisiones técnicas explicadas sin rodeos.',
        },
        {
          icon: "i-lucide-rocket",
          value: 3,
          number: "04",
          title: "Entrega, soporte y mejora",
          content:
            'Dejo la solución <span class="text-highlight">documentada, desplegable y lista para evolucionar</span> con soporte puntual o continuidad técnica.',
        },
      ],
    },
    en: {
      eyebrow: "Process",
      title:
        'Clarity from the first conversation to <span class="text-highlight-ember">delivery.</span>',
      description:
        'The goal is to work with <span class="text-highlight">focus, traceability, and technical decisions</span> you can understand and defend.',
      steps: [
        {
          icon: "i-lucide-search-check",
          value: 0,
          number: "01",
          title: "Discovery",
          content:
            'We clarify <span class="text-highlight">the problem, business context</span>, current systems, and the outcome that really matters.',
        },
        {
          icon: "i-lucide-drafting-compass",
          value: 1,
          number: "02",
          title: "Technical design",
          content:
            'I define an understandable solution: <span class="text-highlight">scope, architecture, risks, and priorities</span>, with a clear implementation path.',
        },
        {
          icon: "i-lucide-code-2",
          value: 2,
          number: "03",
          title: "Iterative build",
          content:
            'I build in <span class="text-highlight">short cycles</span>, with visible deliverables and technical decisions explained clearly.',
        },
        {
          icon: "i-lucide-rocket",
          value: 3,
          number: "04",
          title: "Delivery, support and improvement",
          content:
            'I leave the solution <span class="text-highlight">documented, deployable, and ready to evolve</span> with focused support or technical continuity.',
        },
      ],
    },
  };

  return content[locale.value];
});

const active = ref(0);
const isPaused = ref(false);
let autoStepTimer: ReturnType<typeof setInterval> | undefined;

watch(locale, () => {
  active.value = 0;
});

onMounted(() => {
  autoStepTimer = setInterval(() => {
    if (isPaused.value) return;

    active.value = (active.value + 1) % copy.value.steps.length;
  }, 2000);
});

onBeforeUnmount(() => {
  if (autoStepTimer) {
    clearInterval(autoStepTimer);
  }
});
</script>

<template>
  <section
    id="proceso"
    class="relative isolate overflow-hidden bg-cloud py-20 sm:py-28 dark:bg-ink"
  >
    <InteractiveGridBackground overlay-class="bg-white/72 dark:bg-ink/78" />

    <div class="section-shell">
      <div class="grid gap-12 lg:grid-cols-[0.80fr_1.20fr] lg:items-start">
        <SectionTitle
          :eyebrow="copy.eyebrow"
          :title="copy.title"
          :description="copy.description"
        />

        <UStepper
          v-model="active"
          :items="copy.steps"
          :linear="false"
          size="lg"
          class="w-full"
          :ui="{
            header: 'gap-2 overflow-x-auto pb-2 sm:overflow-visible sm:pb-0',
            item: 'min-w-32',
            trigger:
              'bg-white ring-2 ring-line text-muted shadow-soft transition dark:bg-white/8 dark:ring-white/12 dark:text-white/64 group-data-[state=active]:bg-ember-soft group-data-[state=active]:text-brand-success group-data-[state=active]:ring-ember dark:group-data-[state=active]:bg-brand-success/16 dark:group-data-[state=active]:text-brand-success dark:group-data-[state=active]:ring-brand-success group-data-[state=completed]:bg-ember-soft group-data-[state=completed]:text-brand-success group-data-[state=completed]:ring-ember dark:group-data-[state=completed]:bg-brand-success/16 dark:group-data-[state=completed]:text-brand-success dark:group-data-[state=completed]:ring-brand-success',
            separator:
              'bg-line dark:bg-white/12 group-data-[state=completed]:bg-brand-success',
            wrapper: 'mt-3',
            title: 'text-sm font-semibold text-ink dark:text-white',
            content: 'mt-8',
          }"
        >
          <template #content="{ item }">
            <Transition name="process-step" mode="out-in">
              <div
                :key="item.value"
                @mouseenter="isPaused = true"
                @mouseleave="isPaused = false"
                @focusin="isPaused = true"
                @focusout="isPaused = false"
              >
                <ProcessStep
                  :icon="item.icon"
                  :number="item.number"
                  :title="item.title"
                  :description="item.content"
                />
              </div>
            </Transition>
          </template>
        </UStepper>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process-step-enter-active,
.process-step-leave-active {
  transition:
    opacity 220ms ease,
    transform 220ms ease;
}

.process-step-enter-from {
  opacity: 0;
  transform: translateX(16px);
}

.process-step-leave-to {
  opacity: 0;
  transform: translateX(-12px);
}
</style>
