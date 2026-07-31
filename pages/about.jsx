/* eslint-disable @next/next/no-html-link-for-pages */
import Head from "next/head";
import { useState } from "react";
import {
  FiArrowRight,
  FiBarChart2,
  FiFeather,
  FiHeart,
  FiInstagram,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiMessageCircle,
  FiMonitor,
  FiStar,
  FiTrendingUp,
  FiUsers,
  FiX,
  FiZap,
} from "react-icons/fi";
import { SITE_SEO } from "../seo-config";

const stats = [
  [FiUsers, "10+", "Years of digital experience"],
  [FiMonitor, "2M+", "Users reached through products I’ve built"],
  [FiTrendingUp, "$2.5M+", "Generated in e-commerce revenue"],
  [FiHeart, "30+", "Experts and education brands helped"],
];

const values = [
  [FiHeart, "Purpose first", "We start with your mission and the people you’re here to help."],
  [FiMessageCircle, "Clarity always", "Clear messaging and design create connection and build trust."],
  [FiZap, "Strategy driven", "Data, psychology, and experience guide every decision."],
  [FiFeather, "Beauty matters", "Thoughtful design creates meaningful and memorable experiences."],
  [FiUsers, "Grow together", "I’m invested in your success for the long run."],
];

const timeline = [
  ["2014–2020", "E-commerce Entrepreneur", "Built and scaled an Amazon FBA business to $2.5M in lifetime sales."],
  ["2020–2024", "Product Builder", "Grew a web product from 100K to more than 2M monthly users."],
  ["2024–Present", "Digital Marketer & Strategist", "Managed Meta ad campaigns and growth strategies for education and wellness brands."],
  ["2026", "Founder, Presence Bloom", "Helping experts and creators build digital experiences that attract, engage, and grow."],
];

const tools = ["Figma", "Webflow", "WordPress", "Meta Ads", "GA4", "Hotjar"];

export default function About() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const canonical = `${SITE_SEO.siteUrl}/about`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${canonical}/#webpage`,
        url: canonical,
        name: `About Rose — ${SITE_SEO.siteName}`,
        description: "Meet Rose, the strategist and designer behind Presence Bloom.",
        isPartOf: { "@id": `${SITE_SEO.siteUrl}/#website` },
        about: { "@id": `${canonical}/#rose` },
        breadcrumb: { "@id": `${canonical}/#breadcrumb` },
      },
      {
        "@type": "Person",
        "@id": `${canonical}/#rose`,
        name: "Rose",
        jobTitle: "Founder, Digital Strategist & Designer",
        image: `${SITE_SEO.siteUrl}/rose-founder-original.jpg`,
        worksFor: { "@id": `${SITE_SEO.siteUrl}/#organization` },
        url: canonical,
        knowsAbout: ["Website strategy", "Landing pages", "Conversion copywriting", "Meta advertising", "Digital growth strategy"],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_SEO.siteUrl },
          { "@type": "ListItem", position: 2, name: "About", item: canonical },
        ],
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{`About Rose — ${SITE_SEO.siteName}`}</title>
        <meta name="description" content="Meet Rose, the strategist and designer behind Presence Bloom, helping therapists, coaches, authors, and education brands create digital experiences that grow." />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="profile" />
        <meta property="og:title" content={`About Rose — ${SITE_SEO.siteName}`} />
        <meta property="og:description" content="A blend of creativity, strategy, and heart." />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={`${SITE_SEO.siteUrl}/rose-founder-original.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </Head>

      <header className="header container">
        <a className="brand" href="/"><FiFeather /><span>Presence<br />Bloom</span></a>
        <nav className={`nav-menu${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="/services" onClick={closeMenu}>Services</a>
          <a href="/case-study" onClick={closeMenu}>Case Studies</a>
          <a href="/blog" onClick={closeMenu}>Insights</a>
          <a href="/#tools" onClick={closeMenu}>Resources</a>
          <a className="active" href="/about" onClick={closeMenu}>About</a>
        </nav>
        <a className="button button-pink" href="#contact">Let’s talk <FiArrowRight /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </header>

      <main className="about-page">
        <section className="about-hero">
          <div className="container about-hero-grid">
            <div>
              <p className="eyebrow hero-eyebrow">About Presence Bloom</p>
              <h1 className="hero-title hero-title--serif">Hi, I’m Rose.<br /><em>Nice to meet you.</em></h1>
              <p className="hero-lede">I help therapists, coaches, authors, and education brands build digital presences that attract the right people, communicate with clarity, and create lasting impact.</p>
              <a className="button button-green" href="#contact">Let’s work together <FiArrowRight /></a>
            </div>
            <div className="about-portrait" role="img" aria-label="Rose, founder of Presence Bloom" />
          </div>
        </section>

        <section className="about-story container">
          <div className="about-story-copy">
            <p className="eyebrow">My story</p>
            <h2>A blend of creativity,<br />strategy, and <em>heart.</em></h2>
            <p>My journey has always been about creating digital experiences that make a real difference.</p>
            <p>From building products that reached millions of users to scaling e-commerce brands to multi-million-dollar revenue, I’ve learned that great results happen where strategy meets empathy.</p>
            <p>Presence Bloom was born from my passion for helping purpose-driven experts and educators share their message, grow their impact, and build businesses that support the life they want.</p>
          </div>
          <div>
            <div className="about-stats">{stats.map(([Icon, value, label]) => <article key={label}><Icon /><strong>{value}</strong><span>{label}</span></article>)}</div>
            <blockquote>Good design isn’t just about how it looks.<br />It’s about how it works for the people you serve.</blockquote>
          </div>
        </section>

        <section className="about-values">
          <div className="container">
            <p className="eyebrow">What I believe</p>
            <div className="about-values-grid">{values.map(([Icon, title, text]) => <article key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>)}</div>
          </div>
        </section>

        <section className="about-background">
          <div className="container about-background-grid">
            <div>
              <p className="eyebrow">My background</p>
              <h2>A diverse path that<br /><em>shapes</em> how I show up.</h2>
              <div className="about-timeline">{timeline.map(([years, title, text]) => <article key={title}><span>{years}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
            </div>
            <div className="about-workspace" role="img" aria-label="A Presence Bloom website shown in a warm, plant-filled workspace" />
          </div>
        </section>

        <section className="about-tools container">
          <div><p className="eyebrow">Tools &amp; approach</p><h2>The right <em>tools.</em><br />A thoughtful approach.</h2><p>I combine modern design tools, data-driven strategies, and a deep understanding of human behaviour to create websites and campaigns that truly connect.</p></div>
          <div className="about-tools-grid">{tools.map((tool, index) => <article key={tool}><span>{index === 0 ? <FiLayers /> : index === 3 ? <FiBarChart2 /> : index === 4 ? <FiTrendingUp /> : <FiStar />}</span><strong>{tool}</strong></article>)}</div>
        </section>

        <section className="about-testimonial" id="contact">
          <div className="container"><h2>Let’s create a digital presence that reflects your value and grows <em>your impact.</em></h2><blockquote>“Rose and her team completely transformed our online presence. Our enquiries increased by 3x in the first two months.”<cite>— Sarah K., EMDR Therapist</cite></blockquote><div><a className="button button-acid" href="mailto:hello@presencebloom.com">Book a free discovery call <FiArrowRight /></a><small>No pressure. Just possibilities.</small></div></div>
        </section>
      </main>

      <footer><div className="container footer-grid"><div className="footer-about"><a className="brand" href="/"><FiFeather /><span>Presence<br />Bloom</span></a><p>Websites, landing pages, and Meta ads for experts who change lives.</p><div><FiInstagram /><FiLinkedin /><FiMail /></div></div><div><b>Services</b><a href="/services#websites">Websites</a><a href="/services#landing-pages">Landing Pages</a><a href="/services#meta-ads">Meta Ads</a></div><div><b>Company</b><a href="/about">About</a><a href="/case-study">Case Studies</a><a href="/blog">Blog</a></div><div><b>Resources</b><a href="/blog">Guides</a><a href="/#tools">Templates</a><a href="/#tools">Tools</a></div><div className="footer-signup"><b>Stay connected</b><p>Get insights and strategies delivered to your inbox.</p><div><input type="email" placeholder="Your email address" aria-label="Your email address" /><button aria-label="Subscribe"><FiArrowRight /></button></div></div><div className="legal">© 2026 Presence Bloom<br />All rights reserved.</div></div></footer>
    </>
  );
}
