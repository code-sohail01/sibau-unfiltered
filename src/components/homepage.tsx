import Image from "next/image";
import Link from "next/link";
import {
  academicThemes,
  announcements,
  fictionalStats,
  services,
  storeConcepts,
} from "@/lib/home-content";

export function HomePage() {
  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <Image
          src="/sukkur-iba-campus.webp"
          alt="Sukkur IBA University campus building and landscaped grounds"
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
        <div className="hero-shade" aria-hidden="true" />
        <div className="container hero-content">
          <p className="eyebrow hero-eyebrow">
            THE HONEST UNIVERSITY EXPERIENCE
          </p>
          <h1 id="hero-title">
            Your future starts here.
            <br />
            <em>Your financial problems too.</em>
          </h1>
          <p className="hero-lead">
            A distinguished institution for deadlines, group projects, and the
            occasional degree. Welcome to the unofficial side of campus life.
          </p>
          <div className="hero-actions">
            <Link className="button button-coral" href="/about">
              Meet the institution <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-outline-light" href="/#services">
              Explore student services
            </Link>
          </div>
          <p className="hero-caption">
            <a href="https://www.iba-suk.edu.pk/Content/assets/img/building-1.jpg">
              Campus photograph: Sukkur IBA University
            </a>{" "}
            · Independent student parody
          </p>
        </div>
      </section>

      <aside
        className="news-ticker"
        aria-label="Fictional breaking campus news"
      >
        <div className="container ticker-inner">
          <strong>BREAKING CAMPUS FICTION</strong>
          <p>
            Five group members. One contributor. Equal marks. A tradition of
            excellence.
          </p>
          <Link href="/#announcements">
            Read the fictional bulletins <span aria-hidden="true">→</span>
          </Link>
        </div>
      </aside>

      <section
        className="section section-paper"
        id="announcements"
        aria-labelledby="announcements-title"
      >
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow eyebrow-rust">
                THE NOTICEBOARD · FICTIONAL SATIRE
              </p>
              <h2 id="announcements-title" className="section-title">
                Latest announcements
              </h2>
            </div>
            <p className="section-intro">
              Fresh from the Department of Things That Definitely Did Not
              Happen.
            </p>
          </div>
          <div className="announcement-grid">
            {announcements.map((item) => (
              <article className="announcement" key={item.code}>
                <p className="item-code">{item.code} · FICTION</p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section"
        id="academic-pathways"
        aria-labelledby="academics-title"
      >
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow eyebrow-rust">
                AN INTRODUCTION TO THE ACADEMY
              </p>
              <h2 id="academics-title" className="section-title">
                Academic pathways
              </h2>
            </div>
            <p className="section-intro">
              These are editorial themes, not a verified degree catalogue.
              Official program details arrive after source review.
            </p>
          </div>
          <div className="academic-grid">
            {academicThemes.map((theme) => (
              <article className="academic-panel" key={theme.number}>
                <span className="academic-number" aria-hidden="true">
                  {theme.number}
                </span>
                <h3>{theme.title}</h3>
                <p>{theme.joke}</p>
                <Link className="text-link" href="/academics">
                  View academic preview <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <p className="source-caveat">
            Real programs and fee figures will be cited and dated after
            validation in Sprint 03. Nothing on this page is an official fee
            quote.
          </p>
        </div>
      </section>

      <section
        className="section services-section"
        id="services"
        aria-labelledby="services-title"
      >
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow eyebrow-coral">
                YOUR DESK FOR LIFE&apos;S LARGER QUESTIONS
              </p>
              <h2
                id="services-title"
                className="section-title section-title-light"
              >
                Student services &amp; resource portals
              </h2>
            </div>
            <p className="section-intro section-intro-light">
              A completely unofficial directory of planned tools and entirely
              real student feelings.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <Link
                className="service-item"
                href={service.href}
                key={service.code}
              >
                <span className="service-code" aria-hidden="true">
                  {service.code}
                </span>
                <span className="service-copy">
                  <strong>{service.title}</strong>
                  <span>{service.description}</span>
                  <small>
                    Explore preview <span aria-hidden="true">↗</span>
                  </small>
                </span>
              </Link>
            ))}
          </div>
          <p className="services-footnote">
            Preview links explain future functionality; no student portal or
            account service is active.
          </p>
        </div>
      </section>

      <section
        className="section section-paper"
        id="statistics"
        aria-labelledby="statistics-title"
      >
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow eyebrow-rust">
                AN EXERCISE IN EXTREMELY UNOFFICIAL RESEARCH
              </p>
              <h2 id="statistics-title" className="section-title">
                Department of Questionable Statistics
              </h2>
            </div>
            <p className="fiction-label">
              All figures below are fictional satire, not university data.
            </p>
          </div>
          <div className="stats-grid">
            {fictionalStats.map((stat) => (
              <div className="stat" key={stat.value}>
                <strong>{stat.value}</strong>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="stats-footnote">
            Methodology: group-chat observations, deadline panic, and absolutely
            no real student records.
          </p>
        </div>
      </section>

      <section
        className="section campus-section"
        id="campus-life"
        aria-labelledby="campus-title"
      >
        <div className="container campus-grid">
          <div className="campus-image-wrap">
            <Image
              src="/sukkur-iba-library.webp"
              alt="Students studying in the Sukkur IBA University library"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
              className="campus-image"
            />
            <span className="image-credit">
              <a href="https://www.iba-suk.edu.pk/Content/assets/img/gallery/6-6.jpg">
                Photograph: Sukkur IBA University gallery
              </a>
            </span>
          </div>
          <div className="campus-copy">
            <p className="eyebrow eyebrow-rust">CAMPUS LIFE, MORE OR LESS</p>
            <h2 id="campus-title" className="section-title">
              A place to grow.
              <br />
              And refresh the Wi-Fi.
            </h2>
            <p className="campus-lead">
              University life is made of small moments: late library evenings,
              heroic chai, and the group member whose only message is “seen.”
            </p>
            <ul className="campus-notes">
              <li>
                <strong>Hostel Wi-Fi:</strong> connected emotionally, not
                technically.
              </li>
              <li>
                <strong>Attendance:</strong> physically present, mentally on
                semester break.
              </li>
              <li>
                <strong>Sleep:</strong> proudly offered as an extracurricular
                activity.
              </li>
            </ul>
            <Link className="text-link" href="/about">
              Read our student-centred manifesto{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="section store-section"
        id="store-preview"
        aria-labelledby="store-title"
      >
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow eyebrow-rust">
                CAMPUS SURVIVAL STORE · CONCEPT PREVIEW
              </p>
              <h2 id="store-title" className="section-title">
                Academic survival supplies
              </h2>
            </div>
            <p className="section-intro">
              A future shop for the supplies no prospectus remembers to mention.
              No products can be purchased yet.
            </p>
          </div>
          <div className="store-grid">
            {storeConcepts.map((item) => (
              <article className="store-item" key={item.number}>
                <span className="item-code">CONCEPT {item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <Link className="button button-navy" href="/store">
            Visit store preview <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
