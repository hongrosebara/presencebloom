/* eslint-disable @next/next/no-html-link-for-pages */
import Head from "next/head";
import { useState } from "react";
import { FiArrowRight, FiBarChart2, FiFeather, FiInstagram, FiLinkedin, FiMail, FiMenu, FiMonitor, FiUsers, FiX } from "react-icons/fi";

const services = [
  { icon: FiMonitor, color: "acid", title: "Web Design & Development", text: "Beautiful, fast, and built to convert." },
  { icon: FiFeather, color: "pink", title: "Landing Pages That Convert", text: "Clear messaging. Smart structure. More sign-ups." },
  { icon: FiBarChart2, color: "purple", title: "Meta Ads That Perform", text: "Data-driven campaigns that grow your impact." },
  { icon: FiUsers, color: "green", title: "Ongoing Strategy & Support", text: "We’re your long-term partner, not just a vendor." },
];

const articles = [
  ["Marketing", "How much should coaches spend on Meta Ads?", "article-meta-ads"],
  ["Launch strategy", "How to calculate whether your course launch will be profitable", "article-launch"],
  ["Website design", "What makes a high-converting landing page?", "article-landing-page"],
];

const LinkArrow = ({ children, href = "#" }) => <a className="text-link" href={href}>{children}<FiArrowRight /></a>;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <Head>
        <title>Presence Bloom — Digital experiences that grow your presence</title>
        <meta name="description" content="Conversion-focused websites, landing pages, Meta ads, and growth strategy for expert-led businesses." />
        <meta property="og:title" content="Presence Bloom — We build digital experiences that grow your presence" />
        <meta property="og:image" content="/insight-landing-pages.png" />
      </Head>

      <header className="header container">
        <a className="brand" href="#"><FiFeather /><span>Presence<br />Bloom</span></a>
        <nav className={`nav-menu${menuOpen ? " is-open" : ""}`} aria-label="Main navigation"><a href="/services" onClick={closeMenu}>Services</a><a href="#work" onClick={closeMenu}>Work</a><a href="#tools" onClick={closeMenu}>Tools</a><a href="/about" onClick={closeMenu}>About</a><a href="/blog" onClick={closeMenu}>Blog</a></nav>
        <a className="button button-dark" href="#contact">Work with us <FiArrowRight /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-art" />
          <div className="container hero-inner"><div className="hero-copy">
            <p className="eyebrow hero-eyebrow">Websites. Landing pages. Meta ads.</p>
            <h1 className="hero-title hero-title--serif">We build digital<br />experiences that<br /><em>grow</em> your<br />presence.</h1>
            <p className="hero-lede">Conversion-focused websites, high-performing landing pages, and data-driven Meta ads for therapists, coaches, authors, and education businesses.</p>
            <div className="actions"><a className="button button-dark" href="#contact">Work with us <FiArrowRight /></a><LinkArrow href="#tools">Explore our tools</LinkArrow></div>
          </div></div>
        </section>

        <section className="trust">
          <p>Trusted by experts and education brands</p>
          <div className="container logos"><span>EMDR<small>Therapist</small></span><span>◯ Tai Chi<small>Academy</small></span><span>Wing Chun<small>Online School</small></span><span>Mindful<small>Collective</small></span><span>The Anxious Truth<small>Author &amp; Speaker</small></span></div>
        </section>

        <section className="belief" id="about">
          <div className="belief-copy"><p className="eyebrow eyebrow-acid">We believe</p><h2>Your work changes lives. We make sure more people find it.</h2><LinkArrow>Our approach</LinkArrow></div>
          <div className="belief-image" role="img" aria-label="A confident creative professional in a welcoming studio" />
        </section>

        <section className="services container" id="services">
          <div className="services-intro"><p className="eyebrow">What we do</p><h2><span>Strategy.</span><span>Design.</span><span>Copy.</span><span>Meta ads.</span></h2><LinkArrow href="/services">View all services</LinkArrow></div>
          {services.map(({ icon: Icon, color, title, text }) => <article className="service" key={title}><span className={`service-icon ${color}`}><Icon /></span><h3>{title}</h3><p>{text}</p></article>)}
        </section>

        <section className="case" id="work">
          <div className="case-copy"><p className="eyebrow">Case study</p><h2>From invisible<br />to in-demand.</h2><p>We helped this EMDR therapist attract high-quality clients with a conversion-focused website and strategic Meta ads.</p><LinkArrow href="/case-study">View case study</LinkArrow></div>
          <div className="devices"><div className="desktop"><span>Presence Bloom</span><b>Healing starts with feeling safe.</b><i /></div><div className="phone"><span>PB</span><b>Healing starts here.</b></div></div>
          <div className="metrics"><div><strong>3.6x</strong><span>More inquiries</span></div><div><strong>58%</strong><span>Lower cost per lead</span></div><div><strong>2.1x</strong><span>More booked sessions</span></div></div>
        </section>

        <section className="insights container" id="blog">
          <div className="section-row"><p className="eyebrow">Insights to grow your practice</p><LinkArrow href="/blog">View all articles</LinkArrow></div>
          <div className="article-grid">{articles.map(([type,title,kind]) => <article key={title}><div className={`article-image ${kind}`}><div /></div><p className="eyebrow">{type}</p><h3>{title}</h3><LinkArrow href="/blog">Read more</LinkArrow></article>)}</div>
        </section>

        <section className="cta" id="contact">
          <div className="flowers">✾ ❀ ✾</div><h2>Ready to grow<br />your <em>presence?</em></h2><div><p>Let’s build a digital presence that reflects your value and grows your impact.</p><a className="button button-dark" href="mailto:hello@presencebloom.com">Book a free consultation <FiArrowRight /></a></div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid"><div className="footer-about"><a className="brand" href="#"><FiFeather /><span>Presence<br />Bloom</span></a><p>Websites, landing pages, and Meta ads for experts who change lives.</p><div><FiInstagram /><FiLinkedin /><FiMail /></div></div><div><b>Services</b><a href="#">Web Design</a><a href="#">Landing Pages</a><a href="#">Meta Ads</a><a href="#">Strategy & Support</a></div><div><b>Tools</b><a href="#">All Tools</a><a href="#">Calculators</a><a href="#">Templates</a><a href="#">Resources</a></div><div><b>Company</b><a href="#">About</a><a href="#">Our Approach</a><a href="#">Process</a><a href="#">Contact</a></div><div><b>Resources</b><a href="#">Blog</a><a href="#">Guides</a><a href="#">Case Studies</a><a href="#">Templates</a></div><div className="legal">© 2026 Presence Bloom<br />All rights reserved.</div></div>
      </footer>
    </>
  );
}
