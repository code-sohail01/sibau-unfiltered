import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <BrandMark className="footer-mark" />
          <p className="footer-name">{site.name}</p>
          <p>{site.motto}</p>
          <p className="footer-disclaimer">
            Unofficial student parody. Not affiliated with Sukkur IBA
            University.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            <li>
              <Link href="/about">About the project</Link>
            </li>
            <li>
              <Link href="/admissions">Admissions preview</Link>
            </li>
            <li>
              <Link href="/academics">Academics preview</Link>
            </li>
            <li>
              <Link href="/store">Survival Store preview</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>Student desk</h2>
          <ul>
            <li>
              <Link href="/cms">Certified Misery System</Link>
            </li>
            <li>
              <Link href="/financial-damage">Financial damage</Link>
            </li>
            <li>
              <Link href="/roast">Academic roasts</Link>
            </li>
            <li>
              <Link href="/login">Portal preview</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>Project</h2>
          <p>
            Built as an independent university parody and classroom software
            project.
          </p>
          <a href="https://github.com/code-sohail01/sibau-unfiltered">
            View the repository <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>
            © 2026 SIBAU Unfiltered · Real campus, fictional news, very real
            deadlines.
          </span>
          <span>Made with satire, not university approval.</span>
        </div>
      </div>
    </footer>
  );
}
