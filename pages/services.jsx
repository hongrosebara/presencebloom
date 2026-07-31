/* eslint-disable @next/next/no-html-link-for-pages */
import Head from "next/head";
import { useState } from "react";
import {
  FiArrowRight,
  FiBarChart2,
  FiCheck,
  FiFeather,
  FiInstagram,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiMonitor,
  FiTrendingUp,
  FiX,
} from "react-icons/fi";
import { SITE_SEO } from "../seo-config";

const services = [
  {
    id: "websites",
    number: "01",
    icon: FiMonitor,
    eyebrow: "Websites",
    title: "Strategic websites built to earn trust and enquiries.",
    text: "A complete online home for expert-led businesses ready to look established, communicate clearly, and turn more of the right visitors into clients.",
    image: "/presence-bloom-hero-final.png",
    points: ["Strategy and sitemap", "Conversion-focused copy", "Custom responsive design", "SEO foundations", "Launch support"],
  },
  {
    id: "landing-pages",
    number: "02",
    icon: FiLayers,
    eyebrow: "Landing pages, funnels & campaign pages",
    title: "Focused campaign experiences that move people to act.",
    text: "Purpose-built pages for offers, launches, workshops, lead magnets, and paid campaigns—without the distractions of a full website.",
    image: "/insight-landing-pages.png",
    points: ["Offer and audience strategy", "Landing-page copy", "Campaign page design", "Lead capture and thank-you flow", "Analytics-ready setup"],
  },
  {
    id: "meta-ads",
    number: "03",
    icon: FiBarChart2,
    eyebrow: "Meta ads & growth strategy",
    title: "Campaigns designed around sustainable growth.",
    text: "Data-informed Meta advertising supported by the right message, page, and follow-up journey—so growth is measured by qualified opportunities, not vanity metrics.",
    image: "/insight-launch-strategy.png",
    points: ["Campaign strategy", "Audience and offer alignment", "Creative direction and copy", "Testing and optimization", "Clear performance reporting"],
  },
];

const process = [
  ["Discover", "We clarify your audience, offer, goals, and the opportunity your digital presence needs to support."],
  ["Strategize", "We map the message, customer journey, pages, and campaign structure before design begins."],
  ["Create", "We write, design, and build the experience with clear review points along the way."],
  ["Launch", "We test the full journey, prepare tracking, and confidently bring your new presence live."],
  ["Grow", "We learn from real behavior and improve the system through content, campaigns, and optimization."],
];

export default function Services() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const canonical = `${SITE_SEO.siteUrl}/services`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}/#webpage`,
        url: canonical,
        name: `Services — ${SITE_SEO.siteName}`,
        description: "Websites, landing pages, funnels, campaign pages, Meta ads, and growth strategy for expert-led businesses.",
        isPartOf: { "@id": `${SITE_SEO.siteUrl}/#website` },
      },
      {
        "@type": "ItemList",
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            name: service.eyebrow,
            description: service.text,
            provider: { "@id": `${SITE_SEO.siteUrl}/#organization` },
            url: `${canonical}#${service.id}`,
          },
        })),
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{`Services — ${SITE_SEO.siteName}`}</title>
        <meta name="description" content="Websites, landing pages, funnels, campaign pages, Meta ads, and growth strategy for expert-led businesses." />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`Services — ${SITE_SEO.siteName}`} />
        <meta property="og:description" content="Strategy, copy, design, and Meta ads working together to grow your presence." />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={`${SITE_SEO.siteUrl}/presence-bloom-hero-final.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </Head>

      <header className="header container">
        <a className="brand" href="/"><FiFeather /><span>Presence<br />Bloom</span></a>
        <nav className={`nav-menu${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a className="active" href="/services" onClick={closeMenu}>Services</a>
          <a href="/case-study" onClick={closeMenu}>Case Studies</a>
          <a href="/blog" onClick={closeMenu}>Insights</a>
          <a href="/#tools" onClick={closeMenu}>Resources</a>
          <a href="/about" onClick={closeMenu}>About</a>
        </nav>
        <a className="button button-pink" href="#contact">Let’s talk <FiArrowRight /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </header>

      <main className="services-page">
        <section className="services-hero">
          <div className="container services-hero-grid">
            <div>
              <p className="eyebrow hero-eyebrow">Strategy. Copy. Design. Meta ads.</p>
              <h1 className="hero-title hero-title--serif">Everything your<br />digital presence<br />needs to <em>grow.</em></h1>
              <p className="hero-lede">Conversion-focused websites, campaign pages, funnels, and Meta ads—designed as one connected growth system for experts who make a difference.</p>
              <div className="actions"><a className="button button-dark" href="#contact">Find your best fit <FiArrowRight /></a><a className="text-link" href="#services-list">Explore services <FiArrowRight /></a></div>
            </div>
            <div className="services-hero-image" role="img" aria-label="Presence Bloom website and creative workspace" />
          </div>
        </section>

        <section className="services-belief">
          <div className="container"><p className="eyebrow eyebrow-acid">Our approach</p><h2>Your website, campaigns, and ads should never work in isolation.</h2><p>We connect the strategy, message, design, and traffic so every part of your digital presence supports the same goal: helping more of the right people find you, trust you, and take action.</p></div>
        </section>

        <div className="services-list" id="services-list">
          {services.map(({ id, number, icon: Icon, eyebrow, title, text, image, points }, index) => <section className={`services-detail${index % 2 ? " reverse" : ""}`} id={id} key={id}>
            <div className="services-detail-image" style={{ backgroundImage: `url("${image}")` }} role="img" aria-label="" />
            <div className="services-detail-copy">
              <div className="services-detail-label"><span>{number}</span><Icon /><p className="eyebrow">{eyebrow}</p></div>
              <h2>{title}</h2>
              <p>{text}</p>
              <ul>{points.map((point) => <li key={point}><FiCheck />{point}</li>)}</ul>
              <a className="text-link" href="#contact">Talk about your project <FiArrowRight /></a>
            </div>
          </section>)}
        </div>

        <section className="services-support">
          <div className="container">
            <div><FiTrendingUp /><p className="eyebrow">Ongoing growth support</p><h2>Launch is the beginning—not the finish line.</h2></div>
            <p>When the initial project is live, ongoing strategy can help you improve conversion, develop new campaigns, test Meta ads, and make smarter decisions from real data. Support is shaped around your goals rather than a rigid retainer.</p>
            <a className="button button-acid" href="#contact">Ask about ongoing support <FiArrowRight /></a>
          </div>
        </section>

        <section className="services-process container">
          <div className="services-section-heading"><p className="eyebrow">How we work</p><h2>One clear path from idea to growth.</h2><p>A collaborative process with strategy before decoration and decisions grounded in what your audience needs.</p></div>
          <div className="services-process-grid">{process.map(([title, text], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="services-fit">
          <div className="container">
            <div className="services-fit-image" role="img" aria-label="A warm, modern workspace with plants and a laptop" />
            <div><p className="eyebrow">Not sure what you need?</p><h2>Start with the goal—not the deliverable.</h2><p>You do not need to arrive with a perfect brief. Tell us where your business is now, what you are trying to grow, and what feels stuck. We’ll identify the most useful next step together.</p><a className="button button-pink" href="mailto:hello@presencebloom.com">Book a free discovery call <FiArrowRight /></a></div>
          </div>
        </section>

        <section className="cs-final-cta" id="contact"><div className="container"><h2>Ready to grow<br />your <em>presence?</em></h2><p>Let’s build a digital system that reflects your value and supports your next stage of growth.</p><div><a className="button button-acid" href="mailto:hello@presencebloom.com">Book a free discovery call <FiArrowRight /></a><small>No pressure. Just possibilities.</small></div></div></section>
      </main>

      <footer><div className="container footer-grid"><div className="footer-about"><a className="brand" href="/"><FiFeather /><span>Presence<br />Bloom</span></a><p>Websites, landing pages, and Meta ads for experts who change lives.</p><div><FiInstagram /><FiLinkedin /><FiMail /></div></div><div><b>Services</b><a href="#websites">Websites</a><a href="#landing-pages">Landing Pages</a><a href="#meta-ads">Meta Ads</a><a href="#contact">Strategy &amp; Support</a></div><div><b>Company</b><a href="/#about">About</a><a href="/case-study">Case Studies</a><a href="/blog">Blog</a></div><div><b>Resources</b><a href="/blog">Guides</a><a href="/#tools">Templates</a><a href="/#tools">Tools</a></div><div className="footer-signup"><b>Stay connected</b><p>Get insights and strategies delivered to your inbox.</p><div><input type="email" placeholder="Your email address" aria-label="Your email address" /><button aria-label="Subscribe"><FiArrowRight /></button></div></div><div className="legal">© 2026 Presence Bloom<br />All rights reserved.</div></div></footer>
    </>
  );
}
