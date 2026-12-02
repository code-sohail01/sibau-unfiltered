import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { site } from "@/lib/site";

const mobileLinks = [
  ["Home", "/"],
  ["About the institution", "/about"],
  ["Admissions", "/admissions"],
  ["Academics", "/academics"],
  ["Student services", "/#services"],
  ["CMS preview", "/cms"],
  ["Financial damage", "/financial-damage"],
  ["Academic roasts", "/roast"],
  ["Survival Store", "/store"],
  ["Cart preview", "/cart"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>
            Independent student publication · Est. whenever the deadline was
          </span>
          <nav aria-label="Utility navigation">
            <Link href="/about">About</Link>
            <Link href="/#announcements">Noticeboard</Link>
            <Link href="/login">Student portal preview</Link>
          </nav>
        </div>
      </div>

      <div className="identity-bar">
        <div className="container identity-inner">
          <Link
            className="brand"
            href="/"
            aria-label="SIBAU Unfiltered, homepage"
          >
            <BrandMark className="brand-mark" />
            <span className="brand-copy">
              <strong>{site.name}</strong>
              <span>{site.institution}</span>
            </span>
          </Link>
          <div className="identity-side">
            <p className="identity-motto">{site.motto}</p>
            <p className="parody-notice" role="note">
              Unofficial student parody · Not affiliated with Sukkur IBA
              University
            </p>
          </div>
        </div>
      </div>

      <div className="nav-shell">
        <div className="container">
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/">Home</Link>
            <details className="nav-group">
              <summary>
                University <span aria-hidden="true">⌄</span>
              </summary>
              <div className="nav-dropdown">
                <Link href="/about">About SIBAU Unfiltered</Link>
                <Link href="/#campus-life">Campus life</Link>
                <Link href="/#statistics">Questionable statistics</Link>
              </div>
            </details>
            <details className="nav-group">
              <summary>
                Admissions <span aria-hidden="true">⌄</span>
              </summary>
              <div className="nav-dropdown">
                <Link href="/admissions">Admissions preview</Link>
                <Link href="/financial-damage">Financial damage</Link>
                <Link href="/register">Registration preview</Link>
              </div>
            </details>
            <details className="nav-group">
              <summary>
                Academics <span aria-hidden="true">⌄</span>
              </summary>
              <div className="nav-dropdown">
                <Link href="/academics">Academic programs</Link>
                <Link href="/cms">Certified Misery System</Link>
                <Link href="/roast">Academic roast preview</Link>
              </div>
            </details>
            <details className="nav-group">
              <summary>
                Student life <span aria-hidden="true">⌄</span>
              </summary>
              <div className="nav-dropdown">
                <Link href="/#services">Student services</Link>
                <Link href="/store">Survival Store</Link>
                <Link href="/cart">Cart preview</Link>
              </div>
            </details>
            <Link className="nav-spotlight" href="/store">
              Campus Survival Store <span aria-hidden="true">↗</span>
            </Link>
          </nav>

          <details className="mobile-nav">
            <summary>
              <span>Explore the institution</span>
              <span className="menu-glyph" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </summary>
            <nav aria-label="Mobile navigation">
              {mobileLinks.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
