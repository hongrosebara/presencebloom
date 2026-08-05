/* eslint-disable @next/next/no-html-link-for-pages */
import Head from "next/head";
import SiteHeader from "../components/SiteHeader";
import SplitMediaSection from "../components/SplitMediaSection";
import PageHero from "../components/PageHero";
import ConsultationCta from "../components/ConsultationCta";
import SplitContentBand from "../components/SplitContentBand";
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

  return (
    <>
      <Head>
        <title>EMDR Therapist Case Study — Presence Bloom</title>
        <meta name="description" content="How Presence Bloom helped an EMDR therapist turn an outdated website into a conversion-focused presence that increased enquiries and booked sessions." />
      </Head>
      <SiteHeader />

      <main className="case-study-page">
        <PageHero className="case-study-hero">
            <a className="case-study-hero__back" href="/"><FiArrowLeft /> Back to all case studies</a>
            <div className="case-study-hero__grid">
              <div className="case-study-hero__content">
                <p className="eyebrow eyebrow--hero">Case study</p>
                <h1 className="hero-heading hero-heading--serif">From Invisible<br />to <em>In-Demand</em></h1>
                <p className="case-study-hero__summary hero-summary">How we helped an EMDR therapist redesign her brand and website to attract high-quality clients and fill her program.</p>
                <div className="case-study-hero__metrics">
                  {metrics.map(({ icon: Icon, value, label }) => <div key={label}><Icon /><strong>{value}</strong><span>{label}</span></div>)}
                </div>
                <a className="button button--green" href="#approach">View the website <FiArrowRight /></a>
              </div>
              <div className="case-study-hero__image" role="img" aria-label="Presence Bloom therapy website displayed on a laptop" />
            </div>
        </PageHero>

        <SplitContentBand
          className="case-study-challenge"
          columns="41% 59%"
          primaryWidth="var(--case-primary-width)"
          primaryClassName="case-study-challenge__content"
          secondaryClassName="case-study-challenge__list"
          primary={<>
            <p className="eyebrow eyebrow--acid">The challenge</p>
            <h2>An amazing therapist.<br />A website that didn’t reflect it.</h2>
            <p>The client had an incredible program and transformation to offer, but her website and messaging weren’t connecting with the right people.</p>
          </>}
          secondary={<ul>
            <li>Outdated branding that didn’t stand out</li>
            <li>Confusing website structure</li>
            <li>Low lead generation and low conversions</li>
            <li>Messaging that didn’t resonate</li>
            <li>No clear path from visitor to client</li>
          </ul>}
        />

        <SplitMediaSection
          id="approach"
          className="case-study-approach"
          contentClassName="case-study-approach__content"
          mediaClassName="case-study-approach__image"
          columns="var(--case-split)"
          contentWidth="var(--case-primary-width)"
          fullBleed
          imageAlt="Responsive therapy website shown on desktop and mobile devices"
        >
            <p className="eyebrow eyebrow--acid">Our approach</p>
            <h2>Strategy. Design. Copy.<br />All working together.</h2>
            <p>We created a cohesive brand and a conversion-focused website designed to attract, connect and convert her ideal clients.</p>
            <ul>{approach.map((item) => <li key={item}><FiCheck />{item}</li>)}</ul>
        </SplitMediaSection>

        <section className="case-study-results layout-container">
          <p className="eyebrow">The results</p>
          <h2>Real impact. Real growth.</h2>
          <p>Within 90 days of launch, the client saw significant growth across all key metrics.</p>
          <div className="case-study-results__grid">
            {metrics.map(({ icon: Icon, value, label }) => <div key={label}><Icon /><strong>{value}</strong><span>{label}</span></div>)}
            <div><FiStar /><strong>100%</strong><span>program sold out in 2 weeks</span></div>
            <aside>Her signature program is now consistently full—and she’s booked out 2+ months ahead.</aside>
          </div>
          <blockquote>
            <p>“Working with Presence Bloom was a game changer. They took my vision, understood my message and created a website that truly feels like me.”</p>
            <div className="case-study-results__client"><img src="/presence-bloom-coach-hero.png" alt="Sarah, EMDR therapist and founder" /><span><strong>Sarah K.</strong>EMDR Therapist &amp; Founder</span></div>
          </blockquote>
        </section>

        <section className="case-study-process layout-container">
          <div><p className="eyebrow">Our process</p><h2>A clear path from<br />strategy to results.</h2></div>
          <div className="case-study-process__steps">{process.map(([number, title, text]) => <article key={number}><span>{number}</span><strong>{title}</strong><p>{text}</p></article>)}</div>
        </section>

        <ConsultationCta description="Let’s create a brand and website that attracts your ideal clients and fills your programs." note="No pressure. Just possibilities." />
      </main>

    </>
  );
}
