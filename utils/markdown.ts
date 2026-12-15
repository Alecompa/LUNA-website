import { supHtml } from "@/lib/format";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import remarkParse from "remark-parse";
import rehypeFormat from "rehype-format";
import rehypeStringify from "rehype-stringify";
import rehypeSlug from "rehype-slug";
import { unified } from "unified";
import { texToHtml } from "@/lib/tex";

const articlesDirectory = path.join(process.cwd(), "content/articles");

export type ContentItem = {
  id: string;
  title: string;
  date: string;
  content: string;
  excerpt: string;
  author?: string;
  coverImage?: string;
  readingTime?: string;
  tags?: string[];
};


export async function getContentData(
  id: string,
): Promise<ContentItem> {
  const directory = articlesDirectory;
  const fullPath = path.join(directory, `${id}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");

  const { data, content } = matter(fileContents);

  // Inline math ($^{14}$N(p,$\gamma$)…) becomes HTML in the site's typeface.
  const processedContent = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeSlug)
    .use(rehypeFormat)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(content.replace(/\$[^$\n]+\$/g, (m) => texToHtml(m)));

  const contentHtml = processedContent.toString();

  const titleHtml = texToHtml(data.title);

  // Calculate reading time (rough estimate)
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/g).length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);

  return {
    id,
    title: supHtml(titleHtml),
    date: data.date,
    content: supHtml(contentHtml),
    excerpt: supHtml(texToHtml(data.excerpt || content.slice(0, 150) + "…")),
    author: data.author,
    coverImage: data.coverImage,
    readingTime: `${readingTime} min read`,
    tags: data.tags || [],
  };
}

export function getAllContentIds(): string[] {
  const directory = articlesDirectory;
  const fileNames = fs.readdirSync(directory);
  return fileNames.map((fileName) => fileName.replace(/\.md$/, ""));
}

export async function getAllContentData(
): Promise<ContentItem[]> {
  const directory = articlesDirectory;
  const fileNames = fs.readdirSync(directory);
  const allContentData = await Promise.all(
    fileNames.map(async (fileName) => {
      const id = fileName.replace(/\.md$/, "");
      return getContentData(id);
    }),
  );
  return allContentData.sort((a, b) => (a.date < b.date ? 1 : -1));
}
