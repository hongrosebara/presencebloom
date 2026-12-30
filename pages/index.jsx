import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import { FiArrowUpRight, FiArrowRight, FiPlus } from "react-icons/fi";
import s from "../styles/Learn.module.scss";

const topics = [
  ["Describe your idea", "Choose one product or service. Tell AI who it’s for, what makes it useful and what you want visitors to do next."],
  ["Build your first page", "Watch AI turn your instructions into a working website preview. Learn how to ask for a different layout or a clearer headline."],
  ["Make it yours", "Try your own colours, photos and words. Check the mobile preview and refine the page until it feels like your brand."]
];

const modules = [
  ["Publish your website", "Take your preview online with free hosting. Test your links and learn when a custom domain makes sense."],
  ["Create your content", "Turn questions from your customers into a week of social posts and emails that lead back to your offer."],
  ["Run your first ads", "Choose an audience, set a budget and write an ad for your product or service. Track which clicks turn into enquiries or sales."]
];

const example = "https://www.everydaycultivation.com/";
const course = "mailto:hello@presencebloom.com?subject=Paid%20course%20waitlist&body=" +
  encodeURIComponent("Hi Rose, please let me know when From Website to Customers opens for enrolment.");

const designs = [
  ["alma", "Yoga teacher", "Alma Yoga", "Show a weekly timetable and help new students choose their first class."],
  ["maya", "Coach", "Maya Ellis", "Explain your coaching programme and invite potential clients to book a discovery call."],
  ["willow", "Therapist", "Willow Therapy", "Introduce your approach, explain what a first session is like and offer a way to enquire."],
  ["butter", "Pastel bakery", "Butter Club", "Show off your cupcake flavours and let customers build a box for pickup."],
  ["vow", "Wedding photographer", "Vow & Light", "Tell a love story through a gallery and invite couples to check your availability."],
  ["luna", "Astrologer", "Luna Atlas", "Compare reading options and explain how to book a birth chart session."],
];

function Gallery() {
  const dialog = useRef(null);
  const [selected, select] = useState(null);
  function tilt(event) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", (0.5 - (event.clientY - box.top) / box.height) * 6 + "deg");
    card.style.setProperty("--y", ((event.clientX - box.left) / box.width - 0.5) * 8 + "deg");
  }
  return <section id="ideas" className={s.ideas}>
    <p className={s.label}>Design inspiration</p>
    <h2>Imagine what you <em>could create.</em></h2>
    <p>From yoga studios to creative businesses, discover what’s possible when you combine your ideas with AI.</p>
    <div className={s.examples}>
      {designs.map(([slug, category, name, description]) =>
        <button key={slug} type="button" className={s.design} aria-haspopup="dialog"
          onPointerMove={tilt} onClick={() => {
            select({slug, name});
            dialog.current.showModal();
          }}>
          <img loading="lazy" src={`/bloom/${slug}.webp`} alt={category + " website on laptop and phone"}/>
          <span>{category} <i aria-hidden="true">↗</i></span>
          <strong>{name}</strong><small>{description}</small>
        </button>)}
    </div>
    <dialog ref={dialog} aria-label="Enlarged website concept" onClick={e => {
      if (e.target === e.currentTarget) e.currentTarget.close();
    }}>
      <button aria-label="Close preview" type="button" onClick={() => dialog.current.close()}>×</button>
      {selected && <img src={`/bloom/${selected.slug}.webp`} alt={selected.name}/>}
    </dialog>
  </section>;
}

export default function Home() {
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      let order = 0;
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        target.style.setProperty("--delay", Math.min(order++, 2) * 75 + "ms");
        target.classList.add(s.reveal);
        observer.unobserve(target);
      }
    }, {rootMargin: "0px 0px 32px 0px"});
    document.querySelectorAll(`.${s.design}, .${s.steps} article, .${s.feature} figure`).forEach(el => {
      if (el.getBoundingClientRect().top >= window.innerHeight) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return <div className={s.page} id="top">
    <Head><title>Presence Bloom | AI for women in business</title><meta name="description" content="Join Rose for a free masterclass for women in business. Vibe code your first website in the free class. Learn publishing, content creation and ads in the paid course." /></Head>
    <header className={s.nav}>
      <a className={s.logo} href="#top">Presence Bloom</a>
      <nav><a href="#ideas">Inspiration</a><a href="#masterclass">Free class</a><a href="#course">Course</a><a href="#about">Meet Rose</a><a href="#faq">FAQs</a></nav>
      <Link className={s.pill} href="/masterclass">Free Masterclass <FiArrowUpRight /></Link>
    </header>
    <main>
      <section className={s.hero}>
        <div>
          <p className={s.label}>AI for women in business</p>
          <h1>Learn how to build <br/>your website with AI, <br/>host it for free &amp; <br/><em>market your <span className={s.ink}>business.<svg aria-hidden="true" viewBox="0 0 260 20" fill="none" preserveAspectRatio="none">
              <path pathLength="1" d="M4 16 Q95 -2 245 6 Q259 7 246 9 Q190 10 150 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            </svg></span></em></h1>
          <p className={s.intro}>No coding experience or complicated tech required.</p>
          <div className={s.actions}><Link className={s.pill} href="/masterclass">Free Vibe Coding Masterclass <FiArrowRight/></Link><a href="#about">Meet Rose</a></div>
          <Link className={s.heroPip} href="/masterclass">
            <span>Hi, I’m Pip!<br/>I’ll guide you through<br/>the free class →</span>
          </Link>
        </div>
        <div className={s.photo}>
          <div className={s.prompt} aria-hidden="true">“Create a website for my flower shop.”</div>
          <img src="/bloom/fleur.webp" alt="Florist website concept on laptop and mobile"/>
        </div>
      </section>
      <Gallery />
      <section id="masterclass" className={s.feature}>
        <div>
          <p className={s.label}>Free masterclass · Self-paced</p>
          <h2>Vibe code your first <em>website with AI.</em></h2>
          <p>Whether you teach yoga, run a practice or sell handmade goods, start with one thing you offer. I’ll show you how to describe your idea in plain English and let AI write the code. You’ll finish with a one-page preview you can keep editing.</p>
          <Link className={s.pill} href="/masterclass">Start the free class <FiArrowUpRight /></Link>
          <div className={s.pip}>
            <img src="/bloom/pip.webp" alt="" width="90" height="90" loading="lazy" />
            <span><strong>Hi, I’m Pip!</strong> I’ll share hints as you build your site.
              <small>Five short lessons · About 30 minutes · No video</small>
            </span>
          </div>
        </div>
        <figure>
          <div className={s.devices}>
            {["Desktop", "Phone"].map(device => <div key={device}>
              <iframe title={device + " preview of Everyday Cultivation"} src={example}
                loading="lazy" sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer" />
            </div>)}
          </div>
          <figcaption><a href={example} target="_blank" rel="noopener noreferrer">Open Everyday Cultivation ↗</a></figcaption>
        </figure>
      </section>
      <section id="learn" className={s.learn}>
        <p className={s.label}>Inside the masterclass</p>
        <h2>From idea to <em>website preview.</em></h2>
        <div className={s.steps}>
          {topics.map(([title, body], i) => <article key={title}>
            <b>0{i+1}</b><h3>{title}</h3><p>{body}</p>
          </article>)}
        </div>
      </section>
      <section id="course" className={s.course}>
        <div>
          <div>
            <p className={s.label}>Paid course · Coming soon</p>
            <h2>You’ve built your website. <em>Now what?</em></h2>
            <p>In <strong>From Website to Customers</strong>, I’ll walk you through publishing your site and bringing potential customers to it.</p>
            <a className={s.pill} href={course}>Join the course waitlist <FiArrowUpRight /></a>
            <small>Send the email to request a place on the waitlist.</small>
          </div>
          <ol>{modules.map(([title, body]) => <li key={title}>
            <h3>{title}</h3><p>{body}</p>
          </li>)}</ol>
        </div>
      </section>
      <section id="about" className={s.about}>
        <div className={s.portrait}><div className={s.crop}><img loading="lazy" src="/bloom/rose.webp" alt="Rose, founder of Presence Bloom"/></div></div>
        <div>
          <h2>Hi, I’m <em>Rose.</em></h2>
          <p>I’m the designer and strategist behind Presence Bloom. I work on various projects for independent mental health professionals, small businesses and established companies. I’ve worked on everything from small business websites to platforms that attract over 2 million visitors a month. My advertising work ranges from small-budget campaigns to projects with millions in ad spend.</p>
          <p>I started Presence Bloom to help women bring their business ideas to life sooner, with less money upfront. I’ll show you how to use AI to build your first website, create content and reach the people who need what you have to offer.</p>
          <div className={s.meetPip}>
            <span className={s.wink} aria-hidden="true" />
            <div>
              <small>Meet Pip! She’ll share tips as you build your first website.</small>
              <Link href="/masterclass">Explore the free masterclass <FiArrowRight /></Link>
            </div>
          </div>
        </div>
      </section>
      <section id="faq" className={s.faq}>
        <h2>Before you <em>join</em></h2>
        {[
          ["What should I bring?", "A laptop, a short description of one product or service and a way for clients to reach you. A business email address is enough."],
          ["Do I need to know how to code?", "No. With vibe coding, you describe what you want and AI writes the code. I’ll show you how to preview the result, ask for changes and test the page before sharing it."],
          ["What’s included in the free class?", "You’ll build and customise a website preview with AI. The optional paid course covers publishing, creating content and running ads."],
          ["What costs should I plan for?", "The paid course shows you a free hosting option for business websites within usage limits. A custom domain, premium AI tools and ad spend are separate costs."],
          ["How do I get access?", "Select Start the free class. No sign-up is needed. Your answers and progress stay in this browser when local storage is available."]
        ].map(([question, answer]) => <details key={question}>
          <summary>{question}<FiPlus aria-hidden="true"/></summary><p>{answer}</p>
        </details>)}
      </section>
      <section className={s.end}>
        <h2>Ready to build <em>your website?</em></h2>
        <Link className={s.pill} href="/masterclass">Start the free class <FiArrowUpRight /></Link>
      </section>
    </main>
    <footer>© Presence Bloom <a href="mailto:hello@presencebloom.com">Contact Rose</a><a href="#top">Back to top ↑</a></footer>
  </div>
}
Home.customFooter = true;
