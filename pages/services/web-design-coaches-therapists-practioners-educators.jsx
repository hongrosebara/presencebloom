/* eslint-disable @next/next/no-html-link-for-pages */
import Head from "next/head";
import SiteHeader from "../../components/SiteHeader";
import {
  FiArrowRight,
  FiCheck,
  FiFeather,
  FiHeart,
  FiInstagram,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiMonitor,
  FiShield,
  FiSmartphone,
  FiX,
} from "react-icons/fi";
import { SITE_SEO } from "../../seo-config";

const slug = "/services/web-design-coaches-therapists-practioners-educators";

const starterPoints = [
  "A polished one-page online presence",
  "Customized with your brand, colors, and photography",
  "Mobile-responsive layout",
  "SEO foundations and contact form",
  "A quick, streamlined launch process",
];

const customPoints = [
  "Strategy, sitemap, and conversion planning",
  "A fully custom multi-page design",
  "Conversion-focused copywriting",
  "Booking, email, course, or membership integrations",
  "Blog, resources, and flexible functionality",
];

const comparison = [
  ["Pages", "One focused page", "Multi-page website"],
  ["Design", "Customized starter framework", "Designed around your brand"],
  ["Strategy", "Focused launch essentials", "In-depth strategy and planning"],
  ["Content", "You provide final copy", "Copywriting support included"],
  ["Turnaround", "1–2 weeks", "4–8 weeks"],
  ["Best for", "New and growing practices", "Established expert-led brands"],
];

const process = [
  ["Discover", "We clarify your goals, audience, offer, and what the website needs to accomplish."],
  ["Plan", "We choose the right path and map the message, content, and customer journey."],
  ["Design", "We create a warm, strategic visual direction that reflects your work."],
  ["Build", "We develop the responsive experience and connect the tools you need."],
  ["Launch", "We test every detail and confidently bring your new website live."],
];

export default function WebDesignService() {
  const canonical = `${SITE_SEO.siteUrl}${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonical}/#service`,
    name: "Web Design for Coaches, Therapists, Practitioners and Educators",
    serviceType: "Web design and website development",
    description: "Starter and custom websites for coaches, therapists, practitioners, and educators.",
    url: canonical,
    provider: { "@id": `${SITE_SEO.siteUrl}/#organization` },
    audience: { "@type": "Audience", audienceType: "Coaches, therapists, practitioners, and educators" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website options",
      itemListElement: [
        { "@type": "Offer", name: "Presence Bloom Starter Website", itemOffered: { "@type": "Service", name: "Starter Website" } },
        { "@type": "Offer", name: "Custom Website", itemOffered: { "@type": "Service", name: "Custom Website Design" } },
      ],
    },
  };

  return <>
    <Head>
      <title>Web Design for Coaches, Therapists, Practitioners &amp; Educators — Presence Bloom</title>
      <meta name="description" content="Strategic starter and custom websites for coaches, therapists, practitioners, and educators who want to attract the right clients and grow." />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Web Design for Coaches, Therapists, Practitioners & Educators" />
      <meta property="og:description" content="Choose a streamlined starter website or a fully custom website built for your next stage of growth." />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${SITE_SEO.siteUrl}/presence-bloom-hero-final.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </Head>
      <SiteHeader />

    <main className="web-design-page">
      <section className="web-design-hero">
        <div className="layout-container web-design-hero__grid">
          <div>
            <p className="eyebrow eyebrow--hero">Web design</p>
            <h1 className="hero-heading hero-heading--serif">Beautiful websites<br />that help your<br /><em>practice grow.</em></h1>
            <p className="hero-summary">Whether you’re just getting started or ready for a complete rebrand, we’ll build a website that reflects your work and turns the right visitors into clients.</p>
            <div className="web-design-hero__benefits"><span><FiFeather />Strategic</span><span><FiSmartphone />Responsive</span><span><FiShield />Reliable</span></div>
          </div>
          <div className="web-design-hero__image" role="img" aria-label="A calm, professional therapy website displayed on a laptop" />
        </div>
      </section>

      <section className="website-options layout-container" id="options">
        <div className="section-heading"><FiFeather /><h2>Choose the option that’s right for you</h2><p>Two thoughtful ways to launch a website that meets you where your practice is today.</p></div>
        <div className="website-options__grid">
          <article className="website-option website-option--starter">
            <div className="website-option__content"><span className="website-option__icon"><FiFeather /></span><p className="eyebrow">For newer practices</p><h3>Presence Bloom Starters</h3><p>A beautifully structured one-page website for coaches, therapists, practitioners, and educators who want to launch with clarity.</p><h4>Perfect if you:</h4><ul>{starterPoints.map((point) => <li key={point}><FiCheck />{point}</li>)}</ul><a className="button button--green" href="mailto:hello@presencebloom.com?subject=Starter%20website">Explore starter websites <FiArrowRight /></a></div>
            <div className="website-option__image website-option__image--starter" role="img" aria-label="A warm starter website displayed on mobile" />
          </article>
          <article className="website-option website-option--custom">
            <div className="website-option__content"><span className="website-option__icon"><FiLayers /></span><p className="eyebrow">For established brands</p><h3>Custom Websites</h3><p>A completely original website for established practices ready to sharpen their positioning, expand their offers, and grow.</p><h4>Ideal if you need:</h4><ul>{customPoints.map((point) => <li key={point}><FiCheck />{point}</li>)}</ul><a className="button button--pink" href="mailto:hello@presencebloom.com?subject=Custom%20website">Start a custom project <FiArrowRight /></a></div>
            <div className="website-option__image website-option__image--custom" role="img" aria-label="A custom therapy website displayed on desktop and mobile" />
          </article>
        </div>
      </section>

      <section className="website-comparison layout-container">
        <div className="section-heading"><h2>Which option is right for me?</h2><p>Start with where your business is now—not where you think it should be.</p></div>
        <div className="comparison-table" role="table" aria-label="Compare starter and custom websites">
          <div className="comparison-table__row comparison-table__row--heading" role="row"><strong role="columnheader">What’s included</strong><strong role="columnheader">Starter Website</strong><strong role="columnheader">Custom Website</strong></div>
          {comparison.map(([label, starter, custom]) => <div className="comparison-table__row" role="row" key={label}><strong role="rowheader">{label}</strong><span role="cell">{starter}</span><span role="cell">{custom}</span></div>)}
        </div>
      </section>

      <section className="web-design-process">
        <div className="layout-container"><div className="section-heading"><p className="eyebrow">Our process</p><h2>Simple. Collaborative. Focused on you.</h2></div><div className="web-design-process__grid">{process.map(([title, text], index) => <article key={title}><span>{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div>
      </section>

      <section className="web-design-work layout-container">
        <div className="section-heading"><p className="eyebrow">Selected work</p><h2>Warm, strategic websites built for trust.</h2></div>
        <div className="web-design-work__grid"><a href="/case-study"><span style={{ backgroundImage: 'url("/insight-meta-ads.png")' }} /><strong>Therapist starter website</strong></a><a href="/case-study"><span style={{ backgroundImage: 'url("/presence-bloom-hero-final.png")' }} /><strong>Custom practitioner website</strong></a><a href="/case-study"><span style={{ backgroundImage: 'url("/insight-landing-pages.png")' }} /><strong>Education brand website</strong></a></div>
      </section>

      <section className="web-design-cta" id="contact"><div className="layout-container"><div className="web-design-cta__image" /><div><p className="eyebrow">Ready when you are</p><h2>Ready to create a website that truly represents you?</h2><p>Let’s build a thoughtful digital home that connects, converts, and grows with your practice.</p><a className="button button--green" href="mailto:hello@presencebloom.com?subject=Website%20project">Let’s talk <FiArrowRight /></a></div><div className="web-design-cta__values"><span><FiFeather />Personal approach</span><span><FiShield />Trusted &amp; secure</span><span><FiHeart />Here for you</span></div></div></section>
    </main>

    <footer><div className="layout-container site-footer__grid"><div className="site-footer__about"><a className="site-brand" href="/"><FiFeather /><span>Presence<br />Bloom</span></a><p>Websites, landing pages, and Meta ads for experts who change lives.</p><div><FiInstagram /><FiLinkedin /><FiMail /></div></div><div><b>Services</b><a href={slug}>Web Design</a><a href="/services#landing-pages">Landing Pages</a><a href="/services#meta-ads">Meta Ads</a></div><div><b>Company</b><a href="/about">About</a><a href="/case-study">Case Studies</a><a href="/blog">Insights</a></div><div><b>Resources</b><a href="/blog">Guides</a><a href="/#tools">Templates</a><a href="/#tools">Tools</a></div><div className="site-footer__legal">© 2026 Presence Bloom<br />All rights reserved.</div></div></footer>
  </>;
}
