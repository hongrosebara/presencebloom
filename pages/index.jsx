/* eslint-disable @next/next/no-html-link-for-pages */
import Head from "next/head";
import SiteHeader from "../components/SiteHeader";
import SplitMediaSection from "../components/SplitMediaSection";
import { FiArrowRight, FiBarChart2, FiFeather, FiInstagram, FiLinkedin, FiMail, FiMenu, FiMonitor, FiUsers, FiX } from "react-icons/fi";
import { getAllPosts } from "../lib/blog";

const services = [
  { icon: FiMonitor, color: "home-services__icon--acid", title: "Web Design & Development", text: "Beautiful, fast, and built to convert.", href: "/services/web-design-coaches-therapists-practioners-educators" },
  { icon: FiFeather, color: "home-services__icon--pink", title: "Landing Pages That Convert", text: "Clear messaging. Smart structure. More sign-ups." },
  { icon: FiBarChart2, color: "home-services__icon--purple", title: "Meta Ads That Perform", text: "Data-driven campaigns that grow your impact." },
  { icon: FiUsers, color: "home-services__icon--green", title: "Ongoing Strategy & Support", text: "We’re your long-term partner, not just a vendor." },
];

const LinkArrow = ({ children, href = "#" }) => <a className="text-link" href={href}>{children}<FiArrowRight /></a>;

export default function Home({ insightPosts }) {

  return (
    <>
      <Head>
        <title>Presence Bloom — Digital experiences that grow your presence</title>
        <meta name="description" content="Conversion-focused websites, landing pages, Meta ads, and growth strategy for expert-led businesses." />
        <meta property="og:title" content="Presence Bloom — We build digital experiences that grow your presence" />
        <meta property="og:image" content="/insight-landing-pages.png" />
      </Head>
      <SiteHeader />

      <main>
        <section className="home-hero">
          <div className="home-hero__art" />
          <div className="layout-container home-hero__inner"><div className="home-hero__copy">
            <p className="eyebrow eyebrow--hero">Websites. Landing pages. Meta ads.</p>
            <h1 className="hero-heading hero-heading--serif">Web design<br />that <em>grows</em> your<br />presence.</h1>
            <p className="hero-summary">Conversion-focused websites, high-performing landing pages, copywriting and data-driven Meta ads for therapists, coaches, authors, and education businesses.</p>
            <div className="button-group"><a className="button button--dark" href="#contact">Work with us <FiArrowRight /></a><LinkArrow href="#tools">Explore our tools</LinkArrow></div>
          </div></div>
        </section>

        <SplitMediaSection
          id="about"
          className="home-belief"
          contentClassName="home-belief__copy"
          mediaClassName="home-belief__image"
          columns="43% 57%"
          contentWidth="var(--home-belief-copy-width)"
          fullBleed
          imageAlt="A confident creative professional in a welcoming studio"
        >
          <p className="eyebrow eyebrow--acid">We believe</p><h2>Your work changes lives. We make sure more people find it.</h2><LinkArrow>Our approach</LinkArrow>
        </SplitMediaSection>

        <section className="home-services layout-container" id="services">
          <div className="home-services__intro"><p className="eyebrow">What we do</p><h2><span>Strategy.</span><span>Design.</span><span>Copy.</span><span>Meta ads.</span></h2><LinkArrow href="/services">View all services</LinkArrow></div>
          {services.map(({ icon: Icon, color, title, text, href }) => <article className="home-services__item" key={title}><span className={`home-services__icon ${color}`}><Icon /></span><h3>{href ? <a href={href}>{title}</a> : title}</h3><p>{text}</p>{href && <LinkArrow href={href}>Explore</LinkArrow>}</article>)}
        </section>

        <section className="home-case-study" id="work">
          <div className="home-case-study__copy"><p className="eyebrow">Case study</p><h2>From invisible<br />to in-demand.</h2><p>We helped this EMDR therapist attract high-quality clients with a conversion-focused website and strategic Meta ads.</p><LinkArrow href="/case-study">View case study</LinkArrow></div>
          <div className="device-mockup"><div className="device-mockup__desktop"><span>Presence Bloom</span><b>Healing starts with feeling safe.</b><i /></div><div className="device-mockup__phone"><span>PB</span><b>Healing starts here.</b></div></div>
          <div className="home-case-study__metrics"><div><strong>3.6x</strong><span>More inquiries</span></div><div><strong>58%</strong><span>Lower cost per lead</span></div><div><strong>2.1x</strong><span>More booked sessions</span></div></div>
        </section>

        <section className="home-insights layout-container" id="blog">
          <div className="section-header"><p className="eyebrow">Insights to grow your practice</p><LinkArrow href="/blog">View all articles</LinkArrow></div>
          <div className="home-insights__grid">{insightPosts.map((post) => <article key={post.slug}>
            <a href={`/blog/${post.slug}`} className="home-insights__image" style={{ backgroundImage: `url("${post.image}")` }} role="img" aria-label={post.imageAlt} />
            <p className="eyebrow">{post.category}</p>
            <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
            <LinkArrow href={`/blog/${post.slug}`}>Read more</LinkArrow>
          </article>)}</div>
        </section>

        <section className="home-cta" id="contact">
          <div className="home-cta__inner">
            <div className="home-cta__flowers">✾ ❀ ✾</div>
            <h2>Ready to grow<br />your <em>presence?</em></h2>
            <div className="home-cta__action"><p>Let’s build a digital presence that reflects your value and grows your impact.</p><a className="button button--dark" href="mailto:hello@presencebloom.com">Book a free consultation <FiArrowRight /></a></div>
          </div>
        </section>
      </main>

      <footer>
        <div className="layout-container site-footer__grid"><div className="site-footer__about"><a className="site-brand" href="#"><FiFeather /><span>Presence<br />Bloom</span></a><p>Websites, landing pages, and Meta ads for experts who change lives.</p><div><FiInstagram /><FiLinkedin /><FiMail /></div></div><div><b>Services</b><a href="#">Web Design</a><a href="#">Landing Pages</a><a href="#">Meta Ads</a><a href="#">Strategy & Support</a></div><div><b>Tools</b><a href="#">All Tools</a><a href="#">Calculators</a><a href="#">Templates</a><a href="#">Resources</a></div><div><b>Company</b><a href="#">About</a><a href="#">Our Approach</a><a href="#">Process</a><a href="#">Contact</a></div><div><b>Resources</b><a href="#">Blog</a><a href="#">Guides</a><a href="#">Case Studies</a><a href="#">Templates</a></div><div className="site-footer__legal">© 2026 Presence Bloom<br />All rights reserved.</div></div>
      </footer>
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      insightPosts: getAllPosts().slice(0, 3),
    },
  };
}
