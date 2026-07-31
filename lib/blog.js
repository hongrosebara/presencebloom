import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIRECTORY = path.join(process.cwd(), "content", "blog");

function normalizePost(fileName) {
  const slug = fileName.replace(/\.mdx$/, "");
  const source = fs.readFileSync(path.join(BLOG_DIRECTORY, fileName), "utf8");
  const { data, content } = matter(source);

  return {
    slug,
    content,
    title: data.title || slug,
    description: data.description || "",
    excerpt: data.excerpt || data.description || "",
    date: data.date || "",
    updated: data.updated || data.date || "",
    category: data.category || "Insights",
    tags: Array.isArray(data.tags) ? data.tags : [],
    author: {
      name: data.author?.name || "Presence Bloom",
      role: data.author?.role || "Editorial Team",
      avatar: data.author?.avatar || "",
    },
    image: data.image || "/insight-meta-ads.png",
    imageAlt: data.imageAlt || data.title || "",
    readTime: data.readTime || "6 min read",
    featured: Boolean(data.featured),
    draft: Boolean(data.draft),
  };
}

export function getAllPosts() {
  if (!fs.existsSync(BLOG_DIRECTORY)) return [];

  return fs
    .readdirSync(BLOG_DIRECTORY)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map(normalizePost)
    .filter((post) => !post.draft)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map(({ content, ...post }) => post);
}

export function getPostBySlug(slug) {
  const fileName = `${slug}.mdx`;
  if (!fs.existsSync(path.join(BLOG_DIRECTORY, fileName))) return null;
  return normalizePost(fileName);
}

export function getAllPostSlugs() {
  return getAllPosts().map(({ slug }) => ({ params: { slug } }));
}

export function getRelatedPosts(post, limit = 2) {
  const matches = getAllPosts().filter((candidate) => {
    if (candidate.slug === post.slug) return false;
    const sharesCategory = candidate.category === post.category;
    const sharesTag = candidate.tags.some((tag) => post.tags.includes(tag));
    return sharesCategory || sharesTag;
  });

  const fallback = getAllPosts().filter(({ slug }) => slug !== post.slug);
  return [...matches, ...fallback.filter((post) => !matches.some(({ slug }) => slug === post.slug))].slice(0, limit);
}
