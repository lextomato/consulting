<script setup lang="ts">
import type { SiteLocale } from "~/composables/useSiteLocale";

const { locale, localeOptions, setLocale } = useSiteLocale();

const copy = computed(() =>
  locale.value === "es"
    ? { label: "Idioma", aria: "Cambiar idioma" }
    : { label: "Language", aria: "Change language" },
);

const handleChange = (event: Event) => {
  setLocale((event.target as HTMLSelectElement).value as SiteLocale);
};
</script>

<template>
  <label class="sr-only" for="locale-select">{{ copy.label }}</label>
  <select
    id="locale-select"
    :value="locale"
    class="focus-ring h-10 rounded-md border border-line bg-white px-2.5 text-xs font-semibold text-ink shadow-soft transition hover:border-brand-success dark:border-white/12 dark:bg-white/8 dark:text-white"
    :aria-label="copy.aria"
    @change="handleChange"
  >
    <option
      v-for="option in localeOptions"
      :key="option.value"
      :value="option.value"
      class="text-ink"
    >
      {{ option.label }}
    </option>
  </select>
</template>
