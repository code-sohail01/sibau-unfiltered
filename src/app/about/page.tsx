import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About the parody | SIBAU Unfiltered",
  description:
    "The mission, editorial rules, and honest development status of SIBAU Unfiltered.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="internal-page">
      <div className="internal-banner">
        <div className="container">
          <p className="eyebrow eyebrow-coral">
            ABOUT THE INSTITUTION · UNOFFICIAL BY DESIGN
          </p>
          <h1>An education in the quiet part out loud.</h1>
          <p>
            We take the familiar form of a university website and fill it with
            the parts students usually say in the group chat.
          </p>
        </div>
      </div>

      <div className="container about-layout">
        <article className="about-main">
          <section aria-labelledby="mission-title">
            <p className="eyebrow eyebrow-rust">OUR MISSION</p>
            <h2 id="mission-title">Serious presentation. Unserious reality.</h2>
            <p>
              SIBAU Unfiltered is an independent student parody called the
              Institute of Bills &amp; Assignments. It borrows the rhythm of an
              institutional site—news, programs, student services, and campus
              life—then gives deadlines, group projects, fees, and hostel Wi-Fi
              the attention they have clearly been asking for.
            </p>
            <p>
              The joke is about the shared experience, not about an identifiable
              student, teacher, or staff member. No announcement here should be
              mistaken for an official university notice.
            </p>
          </section>

          <section id="cms" aria-labelledby="cms-title">
            <p className="eyebrow eyebrow-rust">THE STUDENT DESK</p>
            <h2 id="cms-title">What the Certified Misery System will mean</h2>
            <p>
              The future CMS area will use searchable synthetic demo profiles
              and private, voluntary student profiles. A semester estimate will
              use the academic year and term, explain its assumptions, and allow
              a student to correct it after a break or extension. The current
              site does not run that lookup or ask for a real CMS ID.
            </p>
            <Link className="text-link" href="/cms">
              See the honest CMS preview <span aria-hidden="true">→</span>
            </Link>
          </section>

          <section aria-labelledby="editorial-title">
            <p className="eyebrow eyebrow-rust">EDITORIAL CODE</p>
            <h2 id="editorial-title">Facts get sources. Jokes get labels.</h2>
            <p>
              Real degree and fee information will be drawn from public official
              sources, checked for academic year and conflicts, and labelled
              with its provenance. Fee calculations will be estimates, never
              statements of a student&apos;s actual expenditure. The Department
              of Questionable Statistics is entirely fictional satire.
            </p>
            <p>
              Future AI humour will receive only non-identifying categories.
              Names, CMS IDs, email addresses, order information, and student
              records will stay out of model requests. Public example profiles
              will be synthetic.
            </p>
          </section>

          <section aria-labelledby="status-title">
            <p className="eyebrow eyebrow-rust">CURRENT EDITION</p>
            <h2 id="status-title">
              The building is open; most offices are still signs.
            </h2>
            <p>
              The homepage, this About page, navigation, and preview pages are
              working frontend sections. The database, registration, store,
              checkout, calculator, CMS engine, and Gemini features belong to
              later approved sprints. Preview pages state this plainly and do
              not pretend to complete a transaction.
            </p>
            <Link className="button button-navy" href="/">
              Return to the homepage <span aria-hidden="true">→</span>
            </Link>
          </section>
        </article>

        <aside className="about-aside" aria-label="At a glance">
          <span className="item-code">AT A GLANCE</span>
          <h2>Our three founding principles</h2>
          <ol>
            <li>
              <strong>Be recognisable.</strong> Look like an academic
              institution, but keep an original identity.
            </li>
            <li>
              <strong>Be kind.</strong> Roast deadlines and bureaucracy, not
              people.
            </li>
            <li>
              <strong>Be honest.</strong> Mark satire, previews, estimates, and
              real sourced facts clearly.
            </li>
          </ol>
          <p className="about-aside-note">
            Excellence in Education. Bankruptcy in Practice.
          </p>
        </aside>
      </div>
    </main>
  );
}
