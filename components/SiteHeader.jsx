import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";

const navigation = [
  { label: "Services", href: "/services", match: "/services" },
  { label: "Case Studies", href: "/case-study", match: "/case-study" },
  { label: "Insights", href: "/blog", match: "/blog" },
  { label: "Resources", href: "/blog#resources", match: "/resources" },
  { label: "About", href: "/about", match: "/about" },
];

export default function SiteHeader() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header layout-container">
      <Link className="site-brand" href="/" onClick={closeMenu} aria-label="Presence Bloom home">
        <img
          className="site-brand__logo"
          src="/presence-bloom-wordmark-black.png"
          width="1568"
          height="143"
          alt="Presence Bloom"
        />
      </Link>

      <nav id="site-navigation" className={`site-header__nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        {navigation.map(({ label, href, match }) => {
          const active = match !== "/resources" && router.pathname.startsWith(match);
          return <Link className={active ? "is-active" : undefined} href={href} onClick={closeMenu} key={label}>{label}</Link>;
        })}
      </nav>

      <a className="button button--pink site-header__cta" href="mailto:hello@presencebloom.com" onClick={closeMenu}>
        Let’s talk <FiArrowRight />
      </a>

      <button
        className="site-header__menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>
    </header>
  );
}
