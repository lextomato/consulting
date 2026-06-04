<script setup lang="ts">
defineProps<{
  label: string;
  tone?: "blue" | "cyan" | "violet" | "success";
}>();

const toneClasses = {
  blue: "border-brand-blue/20 bg-brand-blue/10 text-brand-blue dark:border-brand-blue/30 dark:bg-brand-blue/16 dark:text-blue-200",
  cyan: "border-brand-cyan/25 bg-brand-cyan/10 text-brand-dark dark:border-brand-cyan/30 dark:bg-brand-cyan/16 dark:text-cyan-100",
  violet:
    "border-brand-violet/20 bg-brand-violet/10 text-brand-violet dark:border-brand-violet/30 dark:bg-brand-violet/16 dark:text-violet-100",
  success:
    "border-brand-success/20 bg-brand-success/10 text-brand-dark dark:border-brand-success/30 dark:bg-brand-success/16 dark:text-emerald-100",
};
</script>

<template>
  <UBadge
    :label="label"
    variant="soft"
    class="rounded-md border px-2 py-1 text-xs font-medium"
    :class="toneClasses[tone ?? 'blue']"
  />
</template>
