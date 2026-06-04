export type SiteLocale = "es" | "en";

type LocaleOption = {
  label: string;
  value: SiteLocale;
};

export const localeOptions: LocaleOption[] = [
  { label: "ES", value: "es" },
  { label: "EN", value: "en" },
];

const localeStorageKey = "site-locale";

export const useSiteLocale = () => {
  const route = useRoute();
  const locale = useState<SiteLocale>("site-locale", () =>
    route.query.lang === "en" ? "en" : "es",
  );

  const setLocale = (value: SiteLocale) => {
    locale.value = value;

    if (import.meta.client) {
      localStorage.setItem(localeStorageKey, value);
      const url = new URL(window.location.href);
      url.searchParams.set("lang", value);
      window.history.replaceState(
        {},
        "",
        `${url.pathname}${url.search}${url.hash}`,
      );
    }
  };

  onMounted(() => {
    if (route.query.lang === "es" || route.query.lang === "en") {
      locale.value = route.query.lang;
      return;
    }

    const storedLocale = localStorage.getItem(localeStorageKey);

    if (storedLocale === "es" || storedLocale === "en") {
      locale.value = storedLocale;
    }
  });

  return {
    locale,
    localeOptions,
    setLocale,
  };
};
