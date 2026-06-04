<script setup lang="ts">
const colorMode = useColorMode();
const { locale } = useSiteLocale();

const isDark = computed(() => colorMode.value === "dark");
const ariaLabel = computed(() => {
  if (locale.value === "en") {
    return isDark.value ? "Enable light mode" : "Enable dark mode";
  }

  return isDark.value ? "Activar modo claro" : "Activar modo oscuro";
});

const toggleColorMode = () => {
  colorMode.preference = isDark.value ? "light" : "dark";
};
</script>

<template>
  <button
    type="button"
    class="focus-ring grid size-10 place-items-center rounded-md border border-line bg-white text-muted shadow-soft transition hover:border-brand-success hover:text-ink dark:border-white/12 dark:bg-white/8 dark:text-white/70 dark:hover:border-brand-success dark:hover:text-white"
    :aria-label="ariaLabel"
    @click="toggleColorMode"
  >
    <UIcon
      :name="isDark ? 'i-lucide-sun' : 'i-lucide-moon'"
      class="size-4"
      aria-hidden="true"
    />
  </button>
</template>
