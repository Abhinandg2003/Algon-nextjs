"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../components/blog/blog.css";

// Blog listing. `posts` are summaries (no article body) passed in by
// app/blogs/page.jsx, newest first.

const PAGE_SIZE = 12;

// Coming back from a post with the browser's Back button should land where
// the visitor left: same filter, search and "Load more" count, scrolled to
// the post they opened. The list state is saved when a card is clicked and
// restored only on a history (Back/Forward) return to /blogs, so arriving
// from a normal link still starts fresh.
const LIST_STATE_KEY = "blogs-list-state";
let returnedViaHistory = false;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => { returnedViaHistory = window.location.pathname === "/blogs"; });
}

function readSavedState() {
  try {
    return JSON.parse(sessionStorage.getItem(LIST_STATE_KEY)) || null;
  } catch {
    return null;
  }
}

// Shortcuts to the posts people search for most (only shown if the post exists)
const POPULAR_TOPICS = [
  ["Best hospital management system in Kochi", "best-hospital-management-system-in-kochi"],
  ["Best HMS software in Kerala", "best-hospital-management-software-in-kerala"],
  ["Hospital management software price in India", "hospital-management-software-price-in-india"],
  ["Hospital management system modules", "hospital-management-system-modules-list"],
  ["NABH compliant HMS", "nabh-compliant-hospital-management-software"],
  ["ABDM & ABHA integration", "abdm-integration-hospital-software"],
  ["OPD management system", "opd-management-system"],
  ["Hospital billing software", "hospital-billing-software-india"],
  ["Clinic management software in India", "best-clinic-management-software-in-india"],
  ["AI in hospital management", "ai-in-hospital-management"],
  ["Hospital management system in UAE", "hospital-management-system-in-uae"],
  ["Software development company in Kochi", "software-development-company-in-kochi"],
];

// Same layout and style as the /portfolio hero: full-screen background image
// with a dark overlay, centred heading and two pill buttons.
function BlogHero() {
  return (
    <section data-navbar="light" className="relative flex h-[100svh] items-center justify-center overflow-hidden bg-[#050508] text-white">
      <img
        src="/images/spark-glass-stripes.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#050508]/55" />

      <div className="relative z-10 flex max-w-[90vw] flex-col items-center px-4 text-center md:max-w-[min(60vw,900px)]">
        <h1 className="text-[clamp(34px,3.6vw,56px)] font-extralight leading-[1.08] tracking-[-0.02em]">
          Hospital software, healthcare AI & engineering insights
        </h1>
        <p className="mt-6 max-w-[620px] text-[clamp(16px,1.2vw,19px)] font-light leading-relaxed text-white/80">
          Practical guides on hospital management systems, clinic software, NABH and ABDM, AI and product
          engineering, from our team in Kochi.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {/* "#bl-insights" smooth-scrolls (SmoothAnchors) to the posts right after the hero */}
          <a
            href="#bl-insights"
            className="rounded-full border border-white bg-white px-7 py-3 text-[15px] font-medium text-[#050508] transition-colors duration-[400ms] ease-out hover:bg-transparent hover:text-white"
          >
            Read the insights
          </a>
          <Link
            href="/contact"
            className="rounded-full border border-white bg-transparent px-7 py-3 text-[15px] font-medium text-white transition-colors duration-[400ms] ease-out hover:bg-white hover:text-[#050508]"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}

function FeaturedPost({ post, onOpen }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="bl-featured" data-slug={post.slug} onClick={() => onOpen(post.slug)}>
      <div className="bl-featured-img">
        <img src={post.image} alt={post.imageAlt} decoding="async" />
      </div>
      <div className="bl-featured-body">
        <div className="bl-featured-top">
          <span className="bl-badge">Featured</span>
          <span className="bd-pill">{post.category}</span>
        </div>
        <h2 className="bl-featured-title">{post.title}</h2>
        <p className="bl-featured-excerpt">{post.excerpt}</p>
        <div className="bl-featured-meta">
          <time dateTime={post.date}>{post.dateLabel}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>
        <span className="bd-btn bd-btn--dark" style={{ alignSelf: "flex-start" }}>
          Read article <ArrowUpRight size={16} />
        </span>
      </div>
    </Link>
  );
}

function BlogCard({ post, onOpen }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="bl-card" data-slug={post.slug} onClick={() => onOpen(post.slug)}>
      <div className="bl-card-img">
        <img src={post.image.replace("w=1600", "w=800")} alt={post.imageAlt} loading="lazy" decoding="async" />
        <span className="bd-pill bd-pill--float">{post.category}</span>
      </div>
      <p className="bl-card-meta">
        <time dateTime={post.date}>{post.dateLabel}</time> · {post.readTime}
      </p>
      <h3 className="bl-card-title">{post.title}</h3>
      <p className="bl-card-excerpt">{post.excerpt}</p>
      <span className="bl-card-link">Read article <ArrowUpRight size={15} /></span>
    </Link>
  );
}

export default function BlogsPage({ posts, categories }) {
  // Client-side Back navigation remounts this page without hydration, so the
  // saved state can be read straight into the initial values.
  const [restored] = useState(() => (returnedViaHistory ? readSavedState() : null));
  const [active, setActive] = useState(restored?.active ?? "All");
  const [query, setQuery] = useState(restored?.query ?? "");
  const [visible, setVisible] = useState(restored?.visible ?? PAGE_SIZE);

  // Scroll back to the post that was opened. Runs a couple of frames late so
  // it lands after the site-wide scroll-to-top on route change.
  useEffect(() => {
    returnedViaHistory = false;
    if (!restored?.slug) return;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const card = document.querySelector(`[data-slug="${restored.slug}"]`);
        if (card) window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - 120, behavior: "instant" });
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [restored]);

  const remember = (slug) => {
    try {
      sessionStorage.setItem(LIST_STATE_KEY, JSON.stringify({ active, query, visible, slug }));
    } catch {}
  };

  const counts = useMemo(() => {
    const c = { All: posts.length };
    for (const p of posts) c[p.category] = (c[p.category] || 0) + 1;
    return c;
  }, [posts]);

  const q = query.trim().toLowerCase();
  const browsing = active === "All" && !q;
  const featured = browsing ? posts.find((p) => p.featured) : null;

  const filtered = posts.filter((p) => {
    if (p === featured) return false;
    if (active !== "All" && p.category !== active) return false;
    if (!q) return true;
    return [p.title, p.excerpt, p.category, ...(p.tags || [])].join(" ").toLowerCase().includes(q);
  });
  const shown = filtered.slice(0, visible);

  const pick = (cat) => { setActive(cat); setVisible(PAGE_SIZE); };
  const topics = POPULAR_TOPICS.filter(([, slug]) => posts.some((p) => p.slug === slug));

  return (
    <>
    {/* Navbar and Footer sit outside .bl-page (dark text) in a white-text
        wrapper, like every other page: text in their dark panels that doesn't
        set its own colour inherits white, not the blog's ink colour */}
    <div className="text-white"><Navbar /></div>
    <div className="bl-page">
      <BlogHero />

      <main id="bl-insights" data-navbar="dark" className="bl-main bd-wrap">
        <div className="bl-head">
          <div>
            <h2 className="bl-heading">Latest insights</h2>
            <p className="bl-sub">
              Guides for hospital owners, clinic teams and founders: choosing and running a hospital management
              system, healthcare compliance, AI that earns its place, and building software that lasts.
            </p>
          </div>
          <div className="bl-search" role="search">
            <Search size={18} className="bl-search-icon" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setVisible(PAGE_SIZE); }}
              placeholder="Search articles"
              aria-label="Search articles"
            />
            {query && (
              <button type="button" className="bl-search-clear" onClick={() => setQuery("")} aria-label="Clear search">
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="bl-filters" role="tablist" aria-label="Filter by category">
          {["All", ...categories].filter((c) => counts[c]).map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active === cat}
              className={`bl-filter ${active === cat ? "is-on" : ""}`}
              onClick={() => pick(cat)}
            >
              {cat} <span className="bl-filter-count">{counts[cat]}</span>
            </button>
          ))}
        </div>

        {featured && <FeaturedPost post={featured} onOpen={remember} />}

        {shown.length ? (
          <div className="bl-grid">
            {shown.map((post) => <BlogCard key={post.slug} post={post} onOpen={remember} />)}
          </div>
        ) : (
          <p className="bl-empty">No articles match “{query}”. Try another word or category.</p>
        )}

        {filtered.length > visible && (
          <div className="bl-more-row">
            <button type="button" className="bd-btn bd-btn--outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
              Load more articles
            </button>
            <span className="bl-more-count">Showing {shown.length} of {filtered.length}</span>
          </div>
        )}

        {topics.length > 0 && (
          <nav className="bl-topics" aria-label="Popular topics">
            <p className="bl-topics-title">Popular topics</p>
            <div className="bl-topics-list">
              {topics.map(([label, slug]) => (
                <Link key={slug} href={`/blogs/${slug}`} className="bl-topic">{label}</Link>
              ))}
            </div>
          </nav>
        )}
      </main>

    </div>
    <div className="text-white"><Footer /></div>
    </>
  );
}
