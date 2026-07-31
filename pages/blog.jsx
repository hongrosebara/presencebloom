/* eslint-disable @next/next/no-html-link-for-pages */
import Head from "next/head";
import SiteHeader from "../components/SiteHeader";
import { useState } from "react";
import {
  FiArrowRight,
  FiFeather,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { getAllPosts } from "../lib/blog";
import { SITE_SEO } from "../seo-config";

const categories = ["All Articles", "Web Design", "Marketing", "Meta Ads", "Branding", "Strategy", "Client Results"];

const formatDate = (date) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(date));

export default function Blog({ posts, featuredPost }) {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const canonical = `${SITE_SEO.siteUrl}/blog`;
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${canonical}/#blog`,
    url: canonical,
    name: `Insights — ${SITE_SEO.siteName}`,
    description: "Website, landing page, Meta ads, and brand-growth insights for therapists, coaches, and education businesses.",
    publisher: { "@id": `${SITE_SEO.siteUrl}/#organization` },
    blogPost: [featuredPost, ...posts].map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${canonical}/${post.slug}`,
      datePublished: post.date,
      image: new URL(post.image, SITE_SEO.siteUrl).toString(),
    })),
  };

  return (
    <>
      <Head>
        <title>Insights — Presence Bloom</title>
        <meta name="description" content="Website, landing page, Meta ads, and brand-growth insights for therapists, coaches, and education businesses." />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_SEO.siteName} />
        <meta property="og:title" content={`Insights — ${SITE_SEO.siteName}`} />
        <meta property="og:description" content="Website, landing page, Meta ads, and brand-growth insights for therapists, coaches, and education businesses." />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={new URL(featuredPost.image, SITE_SEO.siteUrl).toString()} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema).replace(/</g, "\\u003c") }} />
      </Head>
      <SiteHeader />

      <main className="blog-page">
        <section className="blog-hero">
          <div className="layout-container blog-hero__grid">
            <div>
              <p className="eyebrow eyebrow--hero">Blog</p>
              <h1 className="hero-heading hero-heading--serif">Insights that help<br />you <em>grow.</em></h1>
              <p className="hero-summary">Strategies, guides, and inspiration to help therapists, coaches, and education brands build a digital presence that makes an impact.</p>
              <a className="button button--green" href="/services">Explore our services <FiArrowRight /></a>
            </div>
            <div className="blog-hero__image" role="img" aria-label="Presence Bloom website displayed on a laptop in a warm creative workspace" />
          </div>
        </section>

        <section className="blog-filter">
          <div className="layout-container">
            <div className="blog-filter__categories" aria-label="Filter articles by category">
              {categories.map((category) => <button className={activeCategory === category ? "is-active" : ""} type="button" key={category} onClick={() => setActiveCategory(category)}>{category}</button>)}
            </div>
            <button className="blog-filter__search" type="button" aria-label="Search articles"><FiSearch /></button>
          </div>
        </section>

        <section className="blog-page__content layout-container">
          <article className="featured-post">
            <div className="featured-post__image" style={{ backgroundImage: `url("${featuredPost.image}")` }} role="img" aria-label={featuredPost.imageAlt} />
            <div className="featured-post__content">
              <p className="eyebrow">Featured article</p>
              <h2>{featuredPost.title}</h2>
              <p>{featuredPost.excerpt}</p>
              <div className="post-meta"><span className="post-meta__avatar">{featuredPost.author.name.split(" ").map((part) => part[0]).join("")}</span><p><strong>By {featuredPost.author.name}</strong>{formatDate(featuredPost.date)}&nbsp; · &nbsp;{featuredPost.readTime}</p><a href={`/blog/${featuredPost.slug}`}>Read article <FiArrowRight /></a></div>
            </div>
          </article>

          <div className="section-header"><h2>Latest Articles</h2><a href="#">View all articles <FiArrowRight /></a></div>
          <div className="post-grid">
            {posts.map((post) => <article className="post-card" key={post.slug}>
              <div className="post-card__image" style={{ backgroundImage: `url("${post.image}")` }} role="img" aria-label={post.imageAlt} />
              <div className="post-card__content">
                <p className="eyebrow">{post.category}</p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="post-card__meta"><span className="post-meta__avatar">{post.author.name.split(" ").map((part) => part[0]).join("")}</span><p><strong>By {post.author.name}</strong>{formatDate(post.date)}&nbsp; · &nbsp;{post.readTime}</p><a href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}><FiArrowRight /></a></div>
              </div>
            </article>)}
          </div>

          <section className="newsletter">
            <div><p className="eyebrow">Free guide</p><h2>Get weekly insights<br />to <em>grow your practice.</em></h2><p>Join 2,000+ therapists and coaches receiving actionable strategies on websites, marketing, and growth.</p></div>
            <form onSubmit={(event) => event.preventDefault()}><label className="sr-only" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" type="email" placeholder="Your email address" required /><button className="button button--pink" type="submit">Send me insights <FiArrowRight /></button><small>No spam. Unsubscribe anytime.</small></form>
            <div className="newsletter__guide" aria-hidden="true"><span>Presence Bloom</span><strong>5 Steps to a Website That Attracts Your Ideal Clients</strong><i>Free guide</i></div>
          </section>
        </section>

        <section className="case-study-cta">
          <div className="layout-container">
            <h2>Ready to grow<br />your <em>presence?</em></h2>
            <p>Let’s create a digital presence that reflects your value and grows your impact.</p>
            <div><a className="button button--acid" href="mailto:hello@presencebloom.com">Book a free discovery call <FiArrowRight /></a><small>No pressure. Just possibilities.</small></div>
          </div>
        </section>
      </main>

      <footer>
        <div className="layout-container site-footer__grid"><div className="site-footer__about"><a className="site-brand" href="/"><FiFeather /><span>Presence<br />Bloom</span></a><p>Websites, landing pages, and Meta ads for experts who change lives.</p><div><FiInstagram /><FiLinkedin /><FiMail /></div></div><div><b>Services</b><a href="/#services">Web Design</a><a href="/#services">Landing Pages</a><a href="/#services">Meta Ads</a><a href="/#services">Strategy &amp; Support</a></div><div><b>Company</b><a href="/#about">About</a><a href="/#about">Our Approach</a><a href="/case-study">Case Studies</a><a href="/blog">Blog</a></div><div><b>Resources</b><a href="/blog">Guides</a><a href="/#tools">Templates</a><a href="/#tools">Tools</a><a href="/#contact">FAQs</a></div><div className="site-footer__signup"><b>Stay connected</b><p>Get insights and strategies delivered to your inbox.</p><div><input type="email" placeholder="Your email address" aria-label="Your email address" /><button aria-label="Subscribe"><FiArrowRight /></button></div></div><div className="site-footer__legal">© 2026 Presence Bloom<br />All rights reserved.</div></div>
      </footer>
    </>
  );
}

export async function getStaticProps() {
  const allPosts = getAllPosts();
  const featuredPost = allPosts.find(({ featured }) => featured) || allPosts[0];
  const posts = allPosts.filter(({ slug }) => slug !== featuredPost.slug);
  return { props: { posts, featuredPost } };
}
