import Link from "next/link";
import type { PreviewSlug } from "@/lib/previews";
import { previews } from "@/lib/previews";

export function FeaturePreview({ slug }: { slug: PreviewSlug }) {
  const preview = previews[slug];

  return (
    <main id="main-content" className="internal-page">
      <div className="internal-banner">
        <div className="container">
          <p className="eyebrow eyebrow-coral">{preview.eyebrow}</p>
          <h1>{preview.title}</h1>
          <p>{preview.summary}</p>
        </div>
      </div>
      <div className="container preview-layout">
        <article className="preview-body">
          <p className="preview-status">Planned feature · Not implemented</p>
          <h2>What this office will eventually do</h2>
          <ul>
            {preview.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <p className="preview-caution">{preview.caution}</p>
          <div className="preview-actions">
            <Link className="button button-navy" href="/">
              Return to homepage <span aria-hidden="true">→</span>
            </Link>
            <Link className="text-link" href="/about">
              Read about this project <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
        <aside className="preview-aside" aria-label="Development status">
          <span className="item-code">DEVELOPMENT NOTICE</span>
          <h2>On the academic calendar</h2>
          <p>{preview.plannedSprint}</p>
          <p>
            This page is a design preview. It does not save data, create an
            account, submit a request, or claim an official service.
          </p>
        </aside>
      </div>
    </main>
  );
}
