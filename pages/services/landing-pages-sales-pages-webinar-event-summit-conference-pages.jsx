/* eslint-disable @next/next/no-html-link-for-pages */
import Head from "next/head";
import SiteHeader from "../../components/SiteHeader";
import SplitMediaSection from "../../components/SplitMediaSection";
import {
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiEdit3,
  FiFeather,
  FiFlag,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMenu,
  FiMonitor,
  FiSmartphone,
  FiStar,
  FiTarget,
  FiUsers,
  FiX,
} from "react-icons/fi";
import { SITE_SEO } from "../../seo-config";

const slug = "/services/landing-pages-sales-pages-webinar-event-summit-conference-pages";

const pageTypes = [
  [FiMonitor, "Webinar Pages", "Fill webinars and masterclasses with qualified registrants."],
  [FiUsers, "Workshop Pages", "Promote live workshops and trainings with clarity and impact."],
  [FiCalendar, "Event & Summit Pages", "Drive registrations for events, retreats, summits, and conferences."],
  [FiTarget, "Sales Pages", "Convert interest into enrolments, bookings, and course sales."],
  [FiFlag, "Launch Funnels", "Guide your audience through a complete campaign journey."],
  [FiEdit3, "Waitlist Pages", "Build anticipation and grow your list before launch."],
];

const principles = [
  [FiTarget, "Clear message", "One focused promise aligned with the visitor’s intent."],
  [FiCheck, "Strong structure", "A purposeful sequence that answers questions and guides action."],
  [FiStar, "Trust and credibility", "Proof and reassurance placed where hesitation appears."],
  [FiSmartphone, "Mobile optimized", "A polished experience that converts on every screen."],
];

const process = [
  ["Discover", "We clarify the offer, audience, traffic source, and conversion goal."],
  ["Plan", "We map the message, sections, proof, objections, and calls to action."],
  ["Design", "We create a focused, on-brand page designed for conversion."],
  ["Build", "We develop the responsive page and connect forms, booking, or checkout."],
  ["Launch", "We test the complete journey and prepare the page for your campaign."],
];

const examples = [
  ["Live masterclass", "/insight-meta-ads.png"],
  ["Workshop page", "/insight-landing-pages.png"],
  ["Webinar registration", "/presence-bloom-hero-final.png"],
  ["Summit page", "/presence-bloom-approach.png"],
  ["Sales page", "/presence-bloom-case-study.png"],
  ["Waitlist page", "/insight-launch-strategy.png"],
];

export default function LandingPageService() {
  const canonical = `${SITE_SEO.siteUrl}${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonical}/#service`,
    name: "Landing, Sales, Webinar, Event, Summit and Conference Page Design",
    serviceType: "Landing page design and campaign page development",
    description: "Conversion-focused landing pages, sales pages, webinar pages, event pages, summit pages, conference pages, launch funnels, and waitlist pages.",
    url: canonical,
    provider: { "@id": `${SITE_SEO.siteUrl}/#organization` },
    audience: { "@type": "Audience", audienceType: "Coaches, therapists, practitioners, educators, course creators, and expert-led businesses" },
  };

  return <>
    <Head>
      <title>Landing, Sales, Webinar &amp; Event Page Design — Presence Bloom</title>
      <meta name="description" content="Conversion-focused landing pages, sales pages, webinar pages, event, summit, conference, launch funnel, and waitlist pages for expert-led businesses." />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Landing Pages That Convert Visitors Into Action" />
      <meta property="og:description" content="Strategic campaign pages designed to generate registrations, bookings, enrolments, and sales." />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${SITE_SEO.siteUrl}/presence-bloom-case-study.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </Head>
      <SiteHeader />

    <main className="landing-page-service">
      <section className="landing-page-hero">
        <div className="layout-container landing-page-hero__grid">
          <div>
            <p className="eyebrow eyebrow--hero">Landing and campaign page design</p>
            <h1 className="hero-heading hero-heading--serif">Pages that convert<br />visitors into <em>action.</em></h1>
            <p className="hero-summary">Beautiful, strategic landing pages designed around one clear goal—more registrations, bookings, enrolments, and sales.</p>
            <div className="web-design-hero__benefits"><span><FiTarget />Strategic</span><span><FiCheck />Conversion driven</span><span><FiSmartphone />Responsive</span></div>
            <div className="button-group"><a className="button button--green" href="#examples">View examples <FiArrowRight /></a><a className="text-link" href="#contact">Plan your page <FiArrowRight /></a></div>
          </div>
          <div className="landing-page-hero__image" role="img" aria-label="A campaign landing page displayed on desktop and mobile" />
        </div>
      </section>

      <section className="landing-page-types layout-container">
        <div className="section-heading"><p className="eyebrow">One goal. One focused journey.</p><h2>Pages for every offer and every stage.</h2><p>From first interest to final registration, each page is shaped around the action that matters most.</p></div>
        <div className="landing-page-types__grid">{pageTypes.map(([Icon, title, text]) => <article key={title}><span><Icon /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <SplitMediaSection
        className="landing-page-strategy layout-container"
        contentClassName="landing-page-strategy__content"
        mediaClassName="landing-page-strategy__image"
        columns="1fr 1fr"
        mediaFirst
        imageAlt="A conversion page displayed on a laptop in a warm workspace"
      >
        <p className="eyebrow">Conversion by design</p><h2>Designed with strategy.<br />Built for results.</h2><p>We combine persuasive messaging, thoughtful design, and proven conversion principles to help more of the right visitors say yes.</p><div className="landing-page-strategy__principles">{principles.map(([Icon, title, text]) => <article key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>)}</div>
      </SplitMediaSection>

      <section className="web-design-process landing-page-process"><div className="layout-container"><div className="section-heading"><p className="eyebrow">Our process</p><h2>One simple path from idea to launch.</h2></div><div className="web-design-process__grid">{process.map(([title, text], index) => <article key={title}><span>{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="landing-page-examples layout-container" id="examples"><div className="section-heading"><p className="eyebrow">Recent pages</p><h2>Focused experiences for every campaign.</h2></div><div className="landing-page-examples__grid">{examples.map(([title, image]) => <a href="/case-study" key={title}><span style={{ backgroundImage: `url("${image}")` }} /><strong>{title}</strong></a>)}</div></section>

      <section className="web-design-cta" id="contact"><div className="layout-container"><div className="landing-page-cta__image" /><div><p className="eyebrow">Ready to convert?</p><h2>Ready to create a page that gets results?</h2><p>Let’s design a focused campaign experience that attracts the right people and makes taking action feel easy.</p><a className="button button--green" href="mailto:hello@presencebloom.com?subject=Landing%20page%20project">Let’s plan your page <FiArrowRight /></a></div><div className="web-design-cta__values"><span><FiTarget />Focused strategy</span><span><FiCheck />Conversion led</span><span><FiSmartphone />Mobile ready</span></div></div></section>
    </main>

    <footer><div className="layout-container site-footer__grid"><div className="site-footer__about"><a className="site-brand" href="/"><FiFeather /><span>Presence<br />Bloom</span></a><p>Websites, landing pages, and Meta ads for experts who change lives.</p><div><FiInstagram /><FiLinkedin /><FiMail /></div></div><div><b>Services</b><a href="/services/web-design-coaches-therapists-practioners-educators">Web Design</a><a href={slug}>Landing Pages</a><a href="/services#meta-ads">Meta Ads</a></div><div><b>Company</b><a href="/about">About</a><a href="/case-study">Case Studies</a><a href="/blog">Insights</a></div><div><b>Resources</b><a href="/blog">Guides</a><a href="/#tools">Templates</a><a href="/#tools">Tools</a></div><div className="site-footer__legal">© 2026 Presence Bloom<br />All rights reserved.</div></div></footer>
  </>;
}
