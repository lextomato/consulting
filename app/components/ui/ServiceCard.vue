<script setup lang="ts">
defineProps<{
  icon: string;
  title: string;
  description: string;
  bullets: string[];
}>();
</script>

<template>
  <UCard
    as="article"
    class="border-2 border-line bg-brand-card transition hover:-translate-y-1 hover:border-brand-success/30 hover:bg-brand-success/10 dark:border-white/10 dark:bg-white/6 dark:hover:border-brand-success/40 dark:hover:bg-brand-success/12"
    variant="soft"
    :ui="{ body: 'p-6 sm:p-6' }"
  >
    <div
      class="grid size-11 place-items-center rounded-md bg-ember/10 text-ember"
    >
      <UIcon :name="icon" class="size-5" aria-hidden="true" />
    </div>
    <h3 class="mt-5 text-xl font-semibold leading-snug text-ink dark:text-white">
      {{ title }}
    </h3>
    <p
      class="mt-3 text-sm leading-6 text-muted dark:text-white/64"
      v-html="description"
    />
    <ul class="mt-5 space-y-3">
      <li
        v-for="bullet in bullets"
        :key="bullet"
        class="flex gap-3 text-sm leading-6 text-ink dark:text-white/82"
      >
        <UIcon
          name="i-lucide-check"
          class="mt-1 size-4 shrink-0 text-brand-success"
          aria-hidden="true"
        />
        <span v-html="bullet" />
      </li>
    </ul>
  </UCard>
</template>
