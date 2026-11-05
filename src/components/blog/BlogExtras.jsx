import Link from "next/link"
import { ArrowUpRight, Plus } from "lucide-react"
import { Inline } from "./BlogContent"

// Server-rendered pieces of the blog detail page. The FAQ uses native
// <details>, so it opens and closes without JavaScript and every answer is in
// the page source (it also feeds the FAQPage structured data).

export function BlogFaq({ items }) {
  return (
    <section className="bd-faq" aria-labelledby="faq">
      <h2 id="faq" className="bd-h2">Frequently asked questions</h2>
      <div className="bd-faq-list">
        {items.map(({ q, a }, i) => (
          <details key={i} className="bd-faq-item" open={i === 0}>
            <summary>
              <span>{q}</span>
              <Plus size={18} strokeWidth={1.6} aria-hidden="true" className="bd-faq-icon" />
            </summary>
            <p><Inline text={a} /></p>
          </details>
        ))}
      </div>
    </section>
  )
}

// Call to action placed partway through the article
export function InlineCta({ cta }) {
  return (
    <aside className="bd-inline-cta">
      <div>
        <p className="bd-inline-cta-title">{cta.title}</p>
        <p className="bd-inline-cta-text">{cta.text}</p>
      </div>
      <Link href={cta.href} className="bd-btn bd-btn--dark">
        Learn more <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
      </Link>
    </aside>
  )
}
