import { getCollection } from "astro:content";

const dateFormatter = new Intl.DateTimeFormat("es-MX", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
  year: "numeric",
});

export async function getPosts() {
  const posts = await getCollection("posts");
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

export function formatDate(date: Date) {
  return dateFormatter.format(date);
}

export function dateTime(date: Date) {
  return date.toISOString().slice(0, 10);
}
