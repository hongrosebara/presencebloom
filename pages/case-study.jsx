/* eslint-disable @next/next/no-html-link-for-pages */
import Head from "next/head";
import { useState } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiBarChart2,
  FiCalendar,
  FiCheck,
  FiFeather,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiStar,
  FiUsers,
  FiX,
} from "react-icons/fi";

const metrics = [
  { icon: FiUsers, value: "3.6x", label: "more enquiries" },
  { icon: FiBarChart2, value: "58%", label: "lower cost per lead" },
  { icon: FiCalendar, value: "2.1x", label: "more booked sessions" },
];

const approach = [
  "Brand strategy and visual identity",
  "Conversion-focused website design",
  "Clear messaging that speaks to her ideal clients",
  "SEO-optimized pages for organic visibility",
  "Lead magnet and email campaign setup",
];

const process = [
  ["01", "Discover", "We dive into your business, audience and goals."],
  ["02", "Strategize", "We craft a clear plan for your brand, website and growth."],
  ["03", "Design", "We design a beautiful, conversion-focused website."],
  ["04", "Launch", "We optimize, test and launch your new site."],
  ["05", "Grow", "We support you with ads, content and ongoing growth."],
];

export default function CaseStudy() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <Head>
        <title>EMDR Therapist Case Study — Presence Bloom</title>
        <meta name="description" content="How Presence Bloom helped an EMDR therapist turn an outdated website into a conversion-focused presence that increased enquiries and booked sessions." />
      </Head>

      <header className="header container">
        <a className="brand" href="/"><FiFeather /><span>Presence<br />Bloom</span></a>
        <nav className={`nav-menu${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="/services" onClick={closeMenu}>Services</a>
          <a className="active" href="/case-study" onClick={closeMenu}>Case Studies</a>
          <a href="/#blog" onClick={closeMenu}>Insights</a>
          <a href="/#tools" onClick={closeMenu}>Resources</a>
          <a href="/about" onClick={closeMenu}>About</a>
        </nav>
        <a className="button button-pink" href="/#contact">Let’s talk</a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </header>

      <main className="case-study-page">
        <section className="cs-hero">
          <div className="container">
            <a className="cs-back" href="/"><FiArrowLeft /> Back to all case studies</a>
            <div className="cs-hero-grid">
              <div className="cs-hero-copy">
                <p className="eyebrow hero-eyebrow">Case study</p>
                <h1 className="hero-title hero-title--serif">From Invisible<br />to <em>In-Demand</em></h1>
                <p className="cs-lede hero-lede">How we helped an EMDR therapist redesign her brand and website to attract high-quality clients and fill her program.</p>
                <div className="cs-metrics">
                  {metrics.map(({ icon: Icon, value, label }) => <div key={label}><Icon /><strong>{value}</strong><span>{label}</span></div>)}
                </div>
                <a className="button button-green" href="#approach">View the website <FiArrowRight /></a>
              </div>
              <div className="cs-hero-image" role="img" aria-label="Presence Bloom therapy website displayed on a laptop" />
            </div>
          </div>
        </section>

        <section className="cs-challenge">
          <div className="cs-challenge-copy">
            <p className="eyebrow eyebrow-acid">The challenge</p>
            <h2>An amazing therapist.<br />A website that didn’t reflect it.</h2>
            <p>The client had an incredible program and transformation to offer, but her website and messaging weren’t connecting with the right people.</p>
          </div>
          <ul>
            <li>Outdated branding that didn’t stand out</li>
            <li>Confusing website structure</li>
            <li>Low lead generation and low conversions</li>
            <li>Messaging that didn’t resonate</li>
            <li>No clear path from visitor to client</li>
          </ul>
        </section>

        <section className="cs-approach" id="approach">
          <div className="cs-approach-copy">
            <p className="eyebrow eyebrow-acid">Our approach</p>
            <h2>Strategy. Design. Copy.<br />All working together.</h2>
            <p>We created a cohesive brand and a conversion-focused website designed to attract, connect and convert her ideal clients.</p>
            <ul>{approach.map((item) => <li key={item}><FiCheck />{item}</li>)}</ul>
          </div>
          <div className="cs-approach-image" role="img" aria-label="Responsive therapy website shown on desktop and mobile devices" />
        </section>

        <section className="cs-results container">
          <p className="eyebrow">The results</p>
          <h2>Real impact. Real growth.</h2>
          <p>Within 90 days of launch, the client saw significant growth across all key metrics.</p>
          <div className="cs-results-grid">
            {metrics.map(({ icon: Icon, value, label }) => <div key={label}><Icon /><strong>{value}</strong><span>{label}</span></div>)}
            <div><FiStar /><strong>100%</strong><span>program sold out in 2 weeks</span></div>
            <aside>Her signature program is now consistently full—and she’s booked out 2+ months ahead.</aside>
          </div>
          <blockquote>
            <p>“Working with Presence Bloom was a game changer. They took my vision, understood my message and created a website that truly feels like me.”</p>
            <div className="cs-client"><img src="/presence-bloom-coach-hero.png" alt="Sarah, EMDR therapist and founder" /><span><strong>Sarah K.</strong>EMDR Therapist &amp; Founder</span></div>
          </blockquote>
        </section>

        <section className="cs-process container">
          <div><p className="eyebrow">Our process</p><h2>A clear path from<br />strategy to results.</h2></div>
          <div className="cs-process-steps">{process.map(([number, title, text]) => <article key={number}><span>{number}</span><strong>{title}</strong><p>{text}</p></article>)}</div>
        </section>

        <section className="cs-final-cta">
          <div className="container">
            <h2>Ready to grow<br />your <em>presence?</em></h2>
            <p>Let’s create a brand and website that attracts your ideal clients and fills your programs.</p>
            <div><a className="button button-acid" href="mailto:hello@presencebloom.com">Book a free discovery call <FiArrowRight /></a><small>No pressure. Just possibilities.</small></div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid"><div className="footer-about"><a className="brand" href="/"><FiFeather /><span>Presence<br />Bloom</span></a><p>Websites, landing pages, and Meta ads for experts who change lives.</p><div><FiInstagram /><FiLinkedin /><FiMail /></div></div><div><b>Services</b><a href="/#services">Web Design</a><a href="/#services">Landing Pages</a><a href="/#services">Meta Ads</a><a href="/#services">Strategy &amp; Support</a></div><div><b>Tools</b><a href="/#tools">All Tools</a><a href="/#tools">Calculators</a><a href="/#tools">Templates</a><a href="/#tools">Resources</a></div><div><b>Company</b><a href="/#about">About</a><a href="/#about">Our Approach</a><a href="/case-study">Case Studies</a><a href="/#contact">Contact</a></div><div><b>Resources</b><a href="/#blog">Blog</a><a href="/#blog">Guides</a><a href="/case-study">Case Studies</a></div><div className="legal">© 2026 Presence Bloom<br />All rights reserved.</div></div>
      </footer>
    </>
  );
}
