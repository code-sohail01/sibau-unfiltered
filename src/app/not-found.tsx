import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-page container">
      <p className="eyebrow eyebrow-rust">NOTICE OF MISPLACED PAGE</p>
      <h1>Even the timetable cannot find this one.</h1>
      <p>
        The page you requested is not part of this unofficial campus. The
        homepage is still where we left it.
      </p>
      <Link className="button button-navy" href="/">
        Return to homepage <span aria-hidden="true">→</span>
      </Link>
    </main>
  );
}
