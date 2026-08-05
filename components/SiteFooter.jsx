import Link from "next/link";
import { FiInstagram, FiLinkedin, FiMail } from "react-icons/fi";

const footerGroups = [
  {
    title: "Services",
    links: [
      ["Web Design", "/services/web-design-coaches-therapists-practioners-educators"],
      ["Landing Pages", "/services/landing-pages-sales-pages-webinar-event-summit-conference-pages"],
      ["Meta Ads", "/services#meta-ads"],
    ],
  },
  {
    title: "Company",
    links: [["About", "/about"], ["Case Studies", "/case-study"], ["Insights", "/blog"]],
  },
  {
    title: "Resources",
    links: [["Guides", "/blog"], ["Templates", "/#tools"], ["Tools", "/#tools"]],
  },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="layout-container site-footer__grid">
        <div className="site-footer__about">
          <Link className="site-footer__brand" href="/" aria-label="Presence Bloom home">
            <img src="/presence-bloom-wordmark-light.png" width="1568" height="143" alt="Presence Bloom" />
          </Link>
          <p>Websites, landing pages, and Meta ads for experts who change lives.</p>
          <div className="site-footer__socials">
            <a href="#" aria-label="Presence Bloom on Instagram"><FiInstagram /></a>
            <a href="#" aria-label="Presence Bloom on LinkedIn"><FiLinkedin /></a>
            <a href="mailto:hello@presencebloom.com" aria-label="Email Presence Bloom"><FiMail /></a>
          </div>
        </div>

        {footerGroups.map(({ title, links }) => (
          <nav className="site-footer__group" aria-label={`${title} links`} key={title}>
            <b>{title}</b>
            {links.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}
          </nav>
        ))}

        <div className="site-footer__legal">© 2026 Presence Bloom<br />All rights reserved.</div>
      </div>
    </footer>
  );
}
