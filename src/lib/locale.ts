import { getRelativeLocaleUrl } from "astro:i18n";

export type Locale = "es" | "en";
export type Alternates = Record<Locale, string>;

export const otherLocale = { es: "en", en: "es" } as const;
export const languageNames = { es: "Español", en: "English" };

export function localePath(locale: Locale, path = "") {
  return getRelativeLocaleUrl(locale, path);
}

export function publicPath(pathname: string) {
  return pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
}

export function pairedPages(path = ""): Alternates {
  return { es: localePath("es", path), en: localePath("en", path) };
}

export const copy = {
  es: {
    skip: "Saltar al contenido",
    navigation: "Navegación principal",
    home: "Inicio",
    blog: "Artículos",
    allPosts: "Todos los artículos",
    breadcrumb: "Ruta de navegación",
    article: "Artículo",
    sidebar: "Acerca de Jerome y otros enlaces",
    profile: "Mi perfil",
    linkedIn: "Ver LinkedIn",
    explore: "Explorar",
    communities: "Pasatiempos y comunidades",
    elsewhere: "En otras páginas",
    reactArticle: "React In Theory (Eng)",
    monorepoArticle: "Trabajando con Monorepos",
    personalSite: "Jerome Olvera · Sitio personal",
    backToTop: "Volver arriba",
    themeAction: "Activar",
    lightTheme: "Aero claro",
    darkTheme: "Aero oscuro",
  },
  en: {
    skip: "Skip to content",
    navigation: "Main navigation",
    home: "Home",
    blog: "Articles",
    allPosts: "All articles",
    breadcrumb: "Breadcrumb",
    article: "Article",
    sidebar: "About Jerome and other links",
    profile: "My profile",
    linkedIn: "View LinkedIn",
    explore: "Explore",
    communities: "Hobbies and communities",
    elsewhere: "Elsewhere",
    reactArticle: "React In Theory",
    monorepoArticle: "Trabajando con Monorepos (Spanish)",
    personalSite: "Jerome Olvera · Personal site",
    backToTop: "Back to top",
    themeAction: "Switch to",
    lightTheme: "Light Aero",
    darkTheme: "Dark Aero",
  },
};
