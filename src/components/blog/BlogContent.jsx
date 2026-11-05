import { Fragment } from "react"
import Link from "next/link"
import { Lightbulb, TriangleAlert, Sparkles } from "lucide-react"

// Renders the blocks from lib/blogMarkdown.js. No hooks, so it stays a server
// component: the article HTML is in the page source and none of this ships
// to the browser. `midSlot` is placed before the given H2 (a mid-article CTA).

// **bold** and [text](/path) inside a line
export function Inline({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const [, label, href] = link
      return href.startsWith("/") ? (
        <Link key={i} href={href}>{label}</Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
      )
    }
    return part
  })
}

// Callout icon + tone from its bold label ("**Watch out:** …")
function calloutTone(text) {
  const label = (text.match(/^\*\*([^*]+)\*\*/)?.[1] || "").toLowerCase()
  if (/watch|warning|avoid|caution|risk|mistake/.test(label)) return { tone: "warn", Icon: TriangleAlert }
  if (/takeaway|summary|key|bottom line/.test(label)) return { tone: "key", Icon: Sparkles }
  return { tone: "tip", Icon: Lightbulb }
}

function Block({ block }) {
  switch (block.type) {
    case "h2":
      return <h2 id={block.id} className="bd-h2"><Inline text={block.text} /></h2>
    case "h3":
      return <h3 id={block.id} className="bd-h3"><Inline text={block.text} /></h3>
    case "ul":
    case "ol": {
      const List = block.type
      return (
        <List className={`bd-list bd-list--${block.type}`}>
          {block.items.map((item, i) => <li key={i}><Inline text={item} /></li>)}
        </List>
      )
    }
    case "callout": {
      const { tone, Icon } = calloutTone(block.text)
      return (
        <aside className={`bd-callout bd-callout--${tone}`}>
          <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
          <p><Inline text={block.text} /></p>
        </aside>
      )
    }
    case "table":
      return (
        <div className="bd-table-wrap">
          <table className="bd-table">
            <thead>
              <tr>{block.head.map((c, i) => <th key={i}><Inline text={c} /></th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>{row.map((c, i) => <td key={i}><Inline text={c} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    default:
      return <p className="bd-p"><Inline text={block.text} /></p>
  }
}

export default function BlogContent({ blocks, midSlot, midBeforeH2 = 4 }) {
  let h2Seen = 0
  return blocks.map((block, i) => {
    const before = block.type === "h2" && ++h2Seen === midBeforeH2 && midSlot
    return (
      <Fragment key={i}>
        {before}
        <Block block={block} />
      </Fragment>
    )
  })
}
