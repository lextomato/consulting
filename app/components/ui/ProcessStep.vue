<script setup lang="ts">
defineProps<{
  icon: string;
  number: string;
  title: string;
  description: string;
}>();
</script>

<template>
  <UCard
    as="article"
    variant="soft"
    class="border-2 border-line light:bg-brand-card dark:border-white/10 dark:bg-brand-dark"
    :ui="{ body: 'p-6 sm:p-6' }"
  >
    <div class="flex items-center gap-4">
      <span
        class="grid size-11 shrink-0 place-items-center rounded-md bg-cloud text-ember dark:bg-white/8"
      >
        <UIcon :name="icon" class="size-5" aria-hidden="true" />
      </span>
      <div>
        <p class="text-xs font-bold text-ember">{{ number }}</p>
        <h3 class="text-lg font-semibold text-ink dark:text-white">
          {{ title }}
        </h3>
      </div>
    </div>
    <p
      class="mt-4 text-sm leading-6 text-muted dark:text-white/64"
      v-html="description"
    />
  </UCard>
</template>
