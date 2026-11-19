"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, ChevronDown, ChevronRight, Link2, List, Share2 } from "lucide-react";
import { FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { absoluteUrl } from "@/lib/site";
import "../components/blog/blog.css";

// Blog post page. The article body (children) and FAQ are rendered on the
// server by app/blogs/[slug]/page.jsx; this view adds the layout and the
// interactive parts: reading progress, table of contents with the current
// section, share buttons and the related-posts sidebar.

const initials = (name) => name.replace(/^Algon\s+/, "").split(" ").map((w) => w[0]).join("").slice(0, 2);

function ShareButtons({ post, compact = false }) {
  const [copied, setCopied] = useState(false);
  const url = absoluteUrl(`/blogs/${post.slug}`);
  const text = encodeURIComponent(post.title);
  const enc = encodeURIComponent(url);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  const nativeShare = () => navigator.share?.({ title: post.title, url }).catch(() => {});

  const links = [
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc}`, Icon: FaLinkedinIn },
    { label: "Share on X", href: `https://twitter.com/intent/tweet?url=${enc}&text=${text}`, Icon: FaXTwitter },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${text}%20${enc}`, Icon: FaWhatsapp },
  ];

  return (
    <div className={`bd-share ${compact ? "bd-share--compact" : ""}`}>
      {!compact && <span className="bd-share-label">Share</span>}
      {links.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="bd-share-btn">
          <Icon size={14} />
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="Copy link" className="bd-share-btn">
        {copied ? <Check size={15} /> : <Link2 size={15} />}
      </button>
      <button type="button" onClick={nativeShare} aria-label="More sharing options" className="bd-share-btn bd-share-native">
        <Share2 size={15} />
      </button>
      <span className={`bd-copied ${copied ? "is-on" : ""}`} role="status">Link copied</span>
    </div>
  );
}

function SidebarCard({ post, large }) {
  return (
    <Link href={`/blogs/${post.slug}`} className={`bd-side-card ${large ? "bd-side-card--lg" : ""}`}>
      <div className="bd-side-img">
        <img src={post.image.replace("w=1600", "w=600")} alt={post.imageAlt} loading="lazy" decoding="async" />
      </div>
      <div className="bd-side-body">
        <p className="bd-side-meta">{post.category} · {post.readTime}</p>
        <p className="bd-side-title">{post.title}</p>
      </div>
    </Link>
  );
}

function MoreCard({ post }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="bd-more-card">
      <div className="bd-more-img">
        <img src={post.image.replace("w=1600", "w=800")} alt={post.imageAlt} loading="lazy" decoding="async" />
        <span className="bd-pill bd-pill--float">{post.category}</span>
      </div>
      <p className="bd-more-meta">{post.dateLabel} · {post.readTime}</p>
      <h3 className="bd-more-title">{post.title}</h3>
      <p className="bd-more-excerpt">{post.excerpt}</p>
      <span className="bd-more-link">Read article <ArrowUpRight size={15} /></span>
    </Link>
  );
}

export default function BlogDetailPage({ post, toc, related, more, faq, children }) {
  const articleRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(toc[0]?.id);
  const [tocOpen, setTocOpen] = useState(true);
  const [navOpen, setNavOpen] = useState(false);
  const [showNav, setShowNav] = useState(false);

  // Reading progress through the article + when to show the floating navigator
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const read = Math.min(1, Math.max(0, -rect.top / Math.max(total, 1)));
      setProgress(read);
      setShowNav(rect.top < 0 && rect.bottom > window.innerHeight * 0.5);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Section currently being read (the last H2 above the upper third of the screen)
  useEffect(() => {
    const headings = [...(articleRef.current?.querySelectorAll("h2[id]") || [])];
    if (!headings.length) return;
    const observer = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.3;
        let current = headings[0].id;
        for (const h of headings) if (h.getBoundingClientRect().top < line) current = h.id;
        setActive(current);
      },
      { rootMargin: "0px 0px -60% 0px", threshold: [0, 1] }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!navOpen) return;
    const close = (e) => { if (e.key === "Escape") setNavOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [navOpen]);

  const sections = faq ? [...toc, { id: "faq", text: "Frequently asked questions" }] : toc;
  const activeIndex = Math.max(0, sections.findIndex((s) => s.id === active));
  const activeTitle = sections[activeIndex]?.text;
  const ring = 2 * Math.PI * 9;

  return (
    <>
    {/* Navbar and Footer sit outside .bd-page (dark text) in a white-text
        wrapper, like every other page: text in their dark panels that doesn't
        set its own colour inherits white, not the blog's ink colour */}
    <div className="text-white"><Navbar /></div>
    <div id="top" className="bd-page">
      <div className="bd-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <main data-navbar="dark">
        {/* ── Header ─────────────────────────────────────────── */}
        <header className="bd-header bd-wrap">
          <nav aria-label="Breadcrumb" className="bd-crumbs bd-rise">
            <Link href="/">Home</Link>
            <ChevronRight size={15} aria-hidden="true" />
            <Link href="/blogs">Blog</Link>
            <ChevronRight size={15} aria-hidden="true" />
            <span>{post.category}</span>
          </nav>

          {/* Two columns: title block, then a smaller image beside it */}
          <div className="bd-head-grid">
            <div className="bd-head-text">
              <div className="bd-meta-top bd-rise">
                <span className="bd-pill">{post.category}</span>
                <span className="bd-muted">{post.readTime}</span>
              </div>
              <h1 className="bd-title bd-rise">{post.title}</h1>
              <p className="bd-lede bd-rise">{post.excerpt}</p>

              <div className="bd-byline bd-rise">
                <div className="bd-author">
                  <span className="bd-avatar" aria-hidden="true">{initials(post.author.name)}</span>
                  <div>
                    <p className="bd-author-name">{post.author.name}</p>
                    <p className="bd-muted bd-small">
                      <time dateTime={post.date}>{post.dateLabel}</time>
                      {post.updated && (
                        <>
                          {" "}· Updated <time dateTime={post.updated}>{post.updatedLabel}</time>
                        </>
                      )}{" "}
                      · {post.author.role}
                    </p>
                  </div>
                </div>
                <ShareButtons post={post} />
              </div>
            </div>

            <figure className="bd-hero bd-rise">
              <img src={post.image} alt={post.imageAlt} fetchPriority="high" decoding="async" />
            </figure>
          </div>
        </header>

        {/* ── Article + sidebar ──────────────────────────────── */}
        <div className="bd-layout bd-wrap">
          <article ref={articleRef} className="bd-article">
            {toc.length > 2 && (
              <nav className={`bd-toc ${tocOpen ? "is-open" : ""}`} aria-label="Table of contents">
                <button type="button" className="bd-toc-head" onClick={() => setTocOpen((o) => !o)} aria-expanded={tocOpen}>
                  <span><List size={17} aria-hidden="true" /> In this article</span>
                  <ChevronDown size={18} className="bd-toc-chev" aria-hidden="true" />
                </button>
                <ol className="bd-toc-list">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className={s.id === active ? "is-active" : ""}>
                        <span className="bd-toc-num">{String(i + 1).padStart(2, "0")}</span>
                        {s.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="bd-prose">{children}</div>

            {faq}

            <div className="bd-article-foot">
              {post.tags?.length > 0 && (
                <div className="bd-tags">
                  {post.tags.map((t) => <span key={t} className="bd-tag">#{t}</span>)}
                </div>
              )}
              <ShareButtons post={post} />
            </div>

            <div className="bd-author-box">
              <span className="bd-avatar bd-avatar--lg" aria-hidden="true">{initials(post.author.name)}</span>
              <div>
                <p className="bd-muted bd-small">Written by</p>
                <p className="bd-author-box-name">{post.author.name}</p>
                <p className="bd-author-box-text">
                  Algon Solutions is a systems and engineering firm in Kochi, Kerala, building hospital management
                  systems, clinic automation and AI tools for healthcare providers and growing businesses in India,
                  the UAE and the USA.
                </p>
                <Link href="/about-us" className="bd-text-link">About Algon <ArrowUpRight size={14} /></Link>
              </div>
            </div>
          </article>

          <aside className="bd-aside" aria-label="Related articles">
            <div className="bd-aside-inner">
              <div className="bd-aside-head">
                <p>Related articles</p>
                <Link href="/blogs" className="bd-text-link">View all</Link>
              </div>
              <div className="bd-aside-list">
                {related.map((p, i) => <SidebarCard key={p.slug} post={p} large={i === 0} />)}
              </div>
              {post.cta && (
                <div className="bd-aside-cta">
                  <p className="bd-aside-cta-title">{post.cta.title}</p>
                  <Link href={post.cta.href} className="bd-btn bd-btn--light">
                    Explore <ArrowUpRight size={15} />
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* ── More in this category ──────────────────────────── */}
        {more.length > 0 && (
          <section className="bd-more bd-wrap" aria-labelledby="bd-more-title">
            <div className="bd-more-head">
              <h2 id="bd-more-title" className="bd-more-heading">Keep reading</h2>
              <Link href="/blogs" className="bd-btn bd-btn--outline">All articles <ArrowUpRight size={15} /></Link>
            </div>
            <div className="bd-more-grid">
              {more.map((p) => <MoreCard key={p.slug} post={p} />)}
            </div>
          </section>
        )}
      </main>

      {/* ── Closing call to action ───────────────────────────── */}
      {post.cta && (
        <section data-navbar="light" className="bd-cta">
          <div className="bd-wrap bd-cta-inner">
            <h2 className="bd-cta-title">{post.cta.title}</h2>
            <p className="bd-cta-text">{post.cta.text}</p>
            <div className="bd-cta-actions">
              <Link href={post.cta.href} className="bd-btn bd-btn--light">Learn more <ArrowUpRight size={16} /></Link>
              <Link href="/contact" className="bd-btn bd-btn--ghost">Talk to our team</Link>
            </div>
          </div>
        </section>
      )}

      {/* ── Floating section navigator ───────────────────────── */}
      {sections.length > 0 && (
        <div className={`bd-floater ${showNav ? "is-on" : ""}`}>
          {navOpen && (
            <ol className="bd-floater-list">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} onClick={() => setNavOpen(false)} className={s.id === active ? "is-active" : ""}>
                    <span className="bd-toc-num">{String(i + 1).padStart(2, "0")}</span>
                    {s.text}
                  </a>
                </li>
              ))}
            </ol>
          )}
          <div className="bd-floater-bar">
            <button type="button" className="bd-floater-main" onClick={() => setNavOpen((o) => !o)} aria-expanded={navOpen}>
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" className="bd-ring">
                <circle cx="11" cy="11" r="9" className="bd-ring-bg" />
                <circle cx="11" cy="11" r="9" className="bd-ring-fg" strokeDasharray={ring} strokeDashoffset={ring * (1 - progress)} />
              </svg>
              <span className="bd-floater-text">{activeTitle}</span>
              <ChevronDown size={16} className={`bd-floater-chev ${navOpen ? "is-open" : ""}`} aria-hidden="true" />
            </button>
            <a href="#top" className="bd-floater-top" aria-label="Back to top">
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      )}

    </div>
    <div className="text-white"><Footer /></div>
    </>
  );
}
