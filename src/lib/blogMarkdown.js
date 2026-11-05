// ─────────────────────────────────────────────────────────────────────────────
// Blog post markdown → blocks.
//
// Posts in src/data/blog/*.js are written in a small markdown subset; this
// turns it into plain block objects that components/blog/BlogContent.jsx
// renders. Supported:
//   ## H2 (listed in the table of contents)   ### H3
//   - bullet   1. numbered   > **Label:** callout   | table | rows |
//   inline **bold** and [anchor](/path)
// Blocks are separated by blank lines or by a change of line type.
// ─────────────────────────────────────────────────────────────────────────────

// "OPD: the 5-step flow" → "opd-the-5-step-flow"
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/\*\*|\[|\]\([^)]*\)/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-")
}

// Words in the post, ignoring markdown syntax (for read time + structured data)
export function countWords(src) {
  return src
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/[#>*|\-[\]]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length
}

const kindOf = (line) =>
  line.startsWith("### ") ? "h3"
  : line.startsWith("## ") ? "h2"
  : line.startsWith(">") ? "callout"
  : line.startsWith("|") ? "table"
  : /^[-*] /.test(line) ? "ul"
  : /^\d+[.)] /.test(line) ? "ol"
  : "p"

const cells = (line) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim())

export function parseMarkdown(src) {
  const blocks = []
  const toc = []
  const usedIds = new Set()
  const uniqueId = (text) => {
    let id = slugify(text) || "section"
    for (let n = 2; usedIds.has(id); n++) id = `${slugify(text)}-${n}`
    usedIds.add(id)
    return id
  }

  // Group consecutive lines of the same kind; a blank line or a change of
  // kind starts a new block, and headings are always one line.
  const groups = []
  let current = null
  for (const raw of src.trim().split("\n")) {
    const line = raw.trim()
    if (!line) { current = null; continue }
    const kind = kindOf(line)
    if (current && current.kind === kind && kind !== "h2" && kind !== "h3") current.lines.push(line)
    else groups.push((current = { kind, lines: [line] }))
  }

  for (const { kind, lines } of groups) {
    if (kind === "h2" || kind === "h3") {
      const text = lines[0].slice(kind === "h2" ? 3 : 4)
      const id = uniqueId(text)
      blocks.push({ type: kind, text, id })
      if (kind === "h2") toc.push({ id, text: text.replace(/\*\*/g, "") })
    } else if (kind === "callout") {
      blocks.push({ type: "callout", text: lines.map((l) => l.replace(/^>\s?/, "")).join(" ") })
    } else if (kind === "table") {
      const rows = lines.filter((l) => !/^\|?[\s:|-]+\|?$/.test(l)).map(cells)
      blocks.push({ type: "table", head: rows[0], rows: rows.slice(1) })
    } else if (kind === "ul") {
      blocks.push({ type: "ul", items: lines.map((l) => l.replace(/^[-*]\s+/, "")) })
    } else if (kind === "ol") {
      blocks.push({ type: "ol", items: lines.map((l) => l.replace(/^\d+[.)]\s+/, "")) })
    } else {
      blocks.push({ type: "p", text: lines.join(" ") })
    }
  }

  return { blocks, toc }
}
