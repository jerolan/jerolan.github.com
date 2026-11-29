import { getCollection, type CollectionEntry } from "astro:content";
import { localePath, type Locale } from "./locale";

type Post = CollectionEntry<"posts">;
type Translation = CollectionEntry<"translations">;
export type Article = Post | Translation;

const dateOptions = {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
  year: "numeric",
} satisfies Intl.DateTimeFormatOptions;

const dateFormatters = {
  es: new Intl.DateTimeFormat("es-MX", dateOptions),
  en: new Intl.DateTimeFormat("en-US", dateOptions),
};

function byDate(a: Article, b: Article) {
  return b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id);
}

export async function getPosts() {
  return (await getCollection("posts")).sort(byDate);
}

export async function getEnglishPosts() {
  return (await getCollection("translations")).sort(byDate);
}

export function articlePath(locale: Locale, id: string) {
  return localePath(locale, `blog/${id}`);
}

export async function getArticlePaths(locale: Locale) {
  const [posts, translations] = await Promise.all([getPosts(), getEnglishPosts()]);
  const originals = new Set(posts.map(({ id }) => id));
  const englishByOriginal = new Map<string, Translation>();

  for (const translation of translations) {
    const { id: original } = translation.data.translationOf;
    if (!originals.has(original)) {
      throw new Error(`English article "${translation.id}" refers to missing Spanish article "${original}".`);
    }
    const previous = englishByOriginal.get(original);
    if (previous) {
      throw new Error(`Spanish article "${original}" has two English translations, "${previous.id}" and "${translation.id}".`);
    }
    englishByOriginal.set(original, translation);
  }

  if (locale === "en") {
    return translations.map((post) => ({
      params: { slug: post.id },
      props: {
        post,
        alternates: { es: articlePath("es", post.data.translationOf.id), en: articlePath("en", post.id) },
      },
    }));
  }

  return posts.map((post) => {
    const translation = englishByOriginal.get(post.id);
    return {
      params: { slug: post.id },
      props: {
        post,
        alternates: translation ? { es: articlePath("es", post.id), en: articlePath("en", translation.id) } : undefined,
      },
    };
  });
}

export function formatDate(date: Date, locale: Locale) {
  return dateFormatters[locale].format(date);
}

export function dateTime(date: Date) {
  return date.toISOString().slice(0, 10);
}
