import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import rehypeSanitize from "rehype-sanitize";
import { visit } from "unist-util-visit";

function preserveArticleMarkdown() {
  return (tree, file) => {
    const first = tree.children[0];
    const title = file.data.astro?.frontmatter?.title;
    if (first?.type === "heading" && first.depth === 1 &&
        first.children.length === 1 && first.children[0].value === title) {
      tree.children.shift();
    }

    visit(tree, ["image", "link", "definition"], (node) => {
      node.url = node.url.replace(/^(?:\.\.\/)*\/?public\/images\//, "/images/");
    });
  };
}

export default defineConfig({
  site: "https://jerolan.github.io",
  output: "static",
  trailingSlash: "never",
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
    routing: { prefixDefaultLocale: false },
  },
  // GitHub Pages serves flat .html files at their historical extensionless URLs.
  build: { format: "file" },
  markdown: {
    processor: unified({
      smartypants: false,
      syntaxHighlight: false,
      remarkPlugins: [preserveArticleMarkdown],
      rehypePlugins: [rehypeSanitize],
    }),
  },
});
