/* eslint-disable @next/next/no-html-link-for-pages */
import Head from "next/head";
import { useState } from "react";
import { MDXRemote } from "next-mdx-remote";
import { serialize } from "next-mdx-remote/serialize";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiClock,
  FiFeather,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from "../../lib/blog";
import { SITE_SEO } from "../../seo-config";

const slugify = (value) => String(value).toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");

const Heading = ({ children }) => <h2 id={slugify(children)}>{children}</h2>;
const Callout = ({ title, children }) => <div className="article-callout"><FiCheck /><div><strong>{title}</strong>{children}</div></div>;
const mdxComponents = { h2: Heading, Callout };

const formatDate = (date) => new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(date));

export default function BlogPost({ post, mdxSource, headings, relatedPosts }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const canonical = `${SITE_SEO.siteUrl}/blog/${post.slug}`;
  const imageUrl = new URL(post.image, SITE_SEO.siteUrl).toString();
  const organizationId = `${SITE_SEO.siteUrl}/#organization`;
  const websiteId = `${SITE_SEO.siteUrl}/#website`;
  const authorId = `${canonical}/#author`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE_SEO.siteName,
        legalName: SITE_SEO.legalName,
        url: SITE_SEO.siteUrl,
        description: SITE_SEO.siteDescription,
        slogan: SITE_SEO.siteSlogan,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_SEO.siteUrl}/favicon-32x32.png`,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_SEO.siteUrl,
        name: SITE_SEO.siteName,
        publisher: { "@id": organizationId },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": authorId,
        name: post.author.name,
        jobTitle: post.author.role,
        worksFor: { "@id": organizationId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_SEO.siteUrl },
          { "@type": "ListItem", position: 2, name: "Insights", item: `${SITE_SEO.siteUrl}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: canonical },
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${canonical}/#article`,
        headline: post.title,
        description: post.description,
        image: [imageUrl],
        datePublished: post.date,
        dateModified: post.updated,
        author: { "@id": authorId },
        publisher: { "@id": organizationId },
        mainEntityOfPage: canonical,
        articleSection: post.category,
        keywords: post.tags.join(", "),
        inLanguage: "en",
        breadcrumb: { "@id": `${canonical}/#breadcrumb` },
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{`${post.title} — ${SITE_SEO.siteName}`}</title>
        <meta name="description" content={post.description} />
        <meta name="author" content={post.author.name} />
        <meta name="keywords" content={post.tags.join(", ")} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={SITE_SEO.siteName} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:image:alt" content={post.imageAlt} />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:modified_time" content={post.updated} />
        <meta property="article:section" content={post.category} />
        {post.tags.map((tag) => <meta property="article:tag" content={tag} key={tag} />)}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content={imageUrl} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      </Head>

      <header className="header container">
        <a className="brand" href="/"><FiFeather /><span>Presence<br />Bloom</span></a>
        <nav className={`nav-menu${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="/services" onClick={closeMenu}>Services</a>
          <a href="/case-study" onClick={closeMenu}>Case Studies</a>
          <a className="active" href="/blog" onClick={closeMenu}>Insights</a>
          <a href="/#tools" onClick={closeMenu}>Resources</a>
          <a href="/about" onClick={closeMenu}>About</a>
        </nav>
        <a className="button button-pink" href="/#contact">Let’s talk <FiArrowRight /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </header>

      <main className="article-page">
        <header className="article-header">
          <div className="container">
            <a className="article-back" href="/blog"><FiArrowLeft /> Back to insights</a>
            <p className="eyebrow">{post.category}</p>
            <h1>{post.title}</h1>
            <p className="article-deck">{post.excerpt}</p>
            <div className="article-author"><span className="blog-avatar">{post.author.name.split(" ").map((part) => part[0]).join("")}</span><p><strong>{post.author.name}</strong>{post.author.role}</p><span><FiCalendar /> {formatDate(post.date)}</span><span><FiClock /> {post.readTime}</span></div>
          </div>
        </header>

        <div className="article-cover" role="img" aria-label={post.imageAlt} style={{ backgroundImage: `url("${post.image}")` }} />

        <div className="container article-layout">
          <aside className="article-toc">
            <p className="eyebrow">In this guide</p>
            <ol>{headings.map((heading) => <li key={heading.id}><a href={`#${heading.id}`}>{heading.text}</a></li>)}</ol>
          </aside>
          <article className="article-body article-mdx"><MDXRemote {...mdxSource} components={mdxComponents} />
            <div className="article-end-cta">
              <p className="eyebrow">Ready for a stronger website?</p>
              <h2>Build a presence that helps the right clients find you.</h2>
              <a className="button button-pink" href="mailto:hello@presencebloom.com">Book a free discovery call <FiArrowRight /></a>
            </div>
          </article>
        </div>

        {relatedPosts.length > 0 && <section className="article-related container">
          <div className="blog-heading-row"><h2>Keep reading</h2><a href="/blog">View all insights <FiArrowRight /></a></div>
          <div className="article-related-grid">{relatedPosts.map((related) => <a href={`/blog/${related.slug}`} key={related.slug}><span className="blog-card-image" style={{ backgroundImage: `url("${related.image}")` }} /><p className="eyebrow">{related.category}</p><h3>{related.title}</h3></a>)}</div>
        </section>}

        <section className="cs-final-cta"><div className="container"><h2>Ready to grow<br />your <em>presence?</em></h2><p>Let’s create a digital presence that reflects your value and grows your impact.</p><div><a className="button button-acid" href="mailto:hello@presencebloom.com">Book a free discovery call <FiArrowRight /></a><small>No pressure. Just possibilities.</small></div></div></section>
      </main>

      <footer><div className="container footer-grid"><div className="footer-about"><a className="brand" href="/"><FiFeather /><span>Presence<br />Bloom</span></a><p>Websites, landing pages, and Meta ads for experts who change lives.</p><div><FiInstagram /><FiLinkedin /><FiMail /></div></div><div><b>Services</b><a href="/#services">Web Design</a><a href="/#services">Landing Pages</a><a href="/#services">Meta Ads</a></div><div><b>Company</b><a href="/#about">About</a><a href="/case-study">Case Studies</a><a href="/blog">Blog</a></div><div><b>Resources</b><a href="/blog">Guides</a><a href="/#tools">Templates</a><a href="/#tools">Tools</a></div><div className="footer-signup"><b>Stay connected</b><p>Get insights and strategies delivered to your inbox.</p><div><input type="email" placeholder="Your email address" aria-label="Your email address" /><button aria-label="Subscribe"><FiArrowRight /></button></div></div><div className="legal">© 2026 Presence Bloom<br />All rights reserved.</div></div></footer>
    </>
  );
}

export async function getStaticPaths() {
  return { paths: getAllPostSlugs(), fallback: false };
}

export async function getStaticProps({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) return { notFound: true };

  const mdxSource = await serialize(post.content);
  const headings = [...post.content.matchAll(/^##\s+(.+)$/gm)].map((match) => ({ text: match[1], id: slugify(match[1]) }));
  const relatedPosts = getRelatedPosts(post);
  const { content, ...postData } = post;

  return { props: { post: postData, mdxSource, headings, relatedPosts } };
}
