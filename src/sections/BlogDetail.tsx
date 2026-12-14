import { useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowUpRight, Calendar, Clock, Quote } from "lucide-react";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  isoDate?: string;
  readTime: string;
  tags: string[];
}

type Lesson = { num: string; title: string; body?: string };

type Block =
  | { type: "h2"; text: string; id: string }
  | { type: "p"; text: string }
  | { type: "callout"; text: string }
  | { type: "lessons"; items: Lesson[] }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; body: string[][] };

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const isPlain = (text: string) =>
  !/^(## |- |\||\*\*)/.test(text);

function parseContent(content: string): Block[] {
  const paragraphs = content
    .split("\n\n")
    .map((p) => p.trim())
    .filter(Boolean);
  const blocks: Block[] = [];

  for (let i = 0; i < paragraphs.length; i++) {
    const text = paragraphs[i];

    if (text.startsWith("## ")) {
      const heading = text.slice(3).trim();
      blocks.push({ type: "h2", text: heading, id: slugify(heading) });
      continue;
    }

    if (text.startsWith("- ")) {
      blocks.push({
        type: "ul",
        items: text.split("\n").map((line) => line.replace(/^- /, "")),
      });
      continue;
    }

    if (text.startsWith("|")) {
      const rows = text
        .split("\n")
        .filter((line) => !/^\|[\s|:-]+\|$/.test(line.trim()))
        .map((line) =>
          line
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((c) => c.trim())
        );
      const [head, ...body] = rows;
      blocks.push({ type: "table", head, body });
      continue;
    }

    const lesson = text.match(/^\*\*(\d+)\.\s*(.+?)\*\*$/);
    if (lesson) {
      const next = paragraphs[i + 1];
      const item: Lesson = { num: lesson[1], title: lesson[2] };
      if (next && isPlain(next)) {
        item.body = next;
        i++;
      }
      const last = blocks[blocks.length - 1];
      if (last?.type === "lessons") last.items.push(item);
      else blocks.push({ type: "lessons", items: [item] });
      continue;
    }

    if (/^\*\*[^*]+\*\*$/.test(text)) {
      blocks.push({ type: "callout", text: text.slice(2, -2) });
      continue;
    }

    blocks.push({ type: "p", text });
  }

  return blocks;
}

function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <strong key={i} style={{ color: "hsl(var(--foreground))", fontWeight: 600 }}>
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

function spotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
}

function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none" aria-hidden="true">
      <div
        ref={barRef}
        className="h-full origin-left"
        style={{
          transform: "scaleX(0)",
          background:
            "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent-2)))",
          boxShadow: "0 0 12px hsl(var(--accent-2) / 0.6)",
        }}
      />
    </div>
  );
}

export default function BlogDetail({
  article,
  onBack,
}: {
  article: Article;
  onBack: () => void;
}) {
  const blocks = useMemo(() => parseContent(article.content), [article.content]);
  const headings = useMemo(
    () => blocks.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2"),
    [blocks]
  );
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  };

  return (
    <article className="relative max-w-6xl mx-auto">
      <Helmet>
        <title>{article.title} — Punit Mistry</title>
        <meta name="description" content={article.excerpt} />
        <meta name="keywords" content={article.tags.join(", ")} />
        <meta property="og:title" content={`${article.title} — Punit Mistry`} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://punit-dev.vercel.app/articles/${article.id}`} />
        <meta property="og:image" content={`https://punit-dev.vercel.app/og/articles/${article.id}.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={article.title} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${article.title} — Punit Mistry`} />
        <meta name="twitter:description" content={article.excerpt} />
        <meta name="twitter:image" content={`https://punit-dev.vercel.app/og/articles/${article.id}.png`} />
        <link rel="canonical" href={`https://punit-dev.vercel.app/articles/${article.id}`} />
      </Helmet>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": article.title,
          "description": article.excerpt,
          "datePublished": article.isoDate ?? article.date,
          "author": {
            "@type": "Person",
            "name": "Punit Mistry",
            "url": "https://punit-dev.vercel.app"
          },
          "url": `https://punit-dev.vercel.app/articles/${article.id}`,
          "keywords": article.tags.join(", ")
        })}
      </script>

      <ReadingProgress />

      {/* ---------- Hero ---------- */}
      <header className="relative mb-16 md:mb-20">
        <div className="blog-hero-bg" aria-hidden="true">
          <div className="blog-grid" />
          <div className="blog-aurora blog-aurora-1" />
          <div className="blog-aurora blog-aurora-2" />
        </div>

        <div className="relative max-w-3xl">
          <button
            onClick={onBack}
            className="blog-fade-up group font-cta inline-flex items-center gap-2 mb-10 px-4 py-2 rounded-full blog-glass btn-accent"
            style={{ fontSize: 12 }}
          >
            <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Articles
          </button>

          <div className="blog-fade-up flex flex-wrap gap-2 mb-6" style={{ animationDelay: "80ms" }}>
            {article.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="blog-tag font-mono text-[11px] px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <h1
            className="blog-fade-up font-display blog-gradient-text mb-6"
            style={{
              fontSize: "clamp(32px, 5.2vw, 60px)",
              lineHeight: 1.05,
              animationDelay: "160ms",
            }}
          >
            {article.title}
          </h1>

          <p
            className="blog-fade-up text-lg md:text-xl mb-8 max-w-2xl"
            style={{ color: "hsl(var(--muted-foreground))", lineHeight: 1.6, animationDelay: "240ms" }}
          >
            {article.excerpt}
          </p>

          <div
            className="blog-fade-up flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-xs"
            style={{ color: "hsl(var(--muted-foreground))", animationDelay: "320ms" }}
          >
            <span className="flex items-center gap-2.5">
              <span
                className="w-8 h-8 rounded-full grid place-items-center font-heading text-[11px]"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent-2)))",
                  color: "hsl(var(--primary-foreground))",
                }}
              >
                PM
              </span>
              <span style={{ color: "hsl(var(--foreground))" }}>Punit Mistry</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={13} />
              <time dateTime={article.isoDate}>{article.date}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              {article.readTime}
            </span>
          </div>
        </div>
      </header>

      {/* ---------- Body ---------- */}
      <div className="grid lg:grid-cols-[minmax(0,1fr)_220px] gap-12 xl:gap-20">
        <div className="max-w-3xl min-w-0" style={{ color: "hsl(var(--muted-foreground))", lineHeight: 1.85 }}>
          {blocks.map((block, i) => {
            switch (block.type) {
              case "h2":
                return (
                  <h2
                    key={i}
                    id={block.id}
                    className="blog-h2 font-heading mt-16 mb-6 scroll-mt-28"
                    style={{
                      fontSize: "clamp(22px, 3vw, 32px)",
                      letterSpacing: "-0.5px",
                      color: "hsl(var(--foreground))",
                    }}
                  >
                    {block.text}
                  </h2>
                );

              case "ul":
                return (
                  <ul key={i} className="grid sm:grid-cols-2 gap-3 my-8">
                    {block.items.map((item, j) => (
                      <li
                        key={j}
                        className="blog-glass rounded-xl px-4 py-3 flex items-start gap-3 text-[15px]"
                        style={{ lineHeight: 1.5 }}
                      >
                        <span className="blog-dot mt-[7px] shrink-0" aria-hidden="true" />
                        <span>{renderInline(item)}</span>
                      </li>
                    ))}
                  </ul>
                );

              case "callout":
                return (
                  <blockquote key={i} className="blog-callout relative my-10 rounded-2xl px-6 py-6 md:px-8 md:py-7">
                    <Quote
                      size={20}
                      className="mb-3"
                      style={{ color: "hsl(var(--accent-2))" }}
                      aria-hidden="true"
                    />
                    <p
                      className="font-heading"
                      style={{
                        fontSize: "clamp(18px, 2.2vw, 22px)",
                        lineHeight: 1.45,
                        color: "hsl(var(--foreground))",
                      }}
                    >
                      {block.text}
                    </p>
                  </blockquote>
                );

              case "lessons":
                return (
                  <div key={i} className="grid md:grid-cols-2 gap-4 my-8">
                    {block.items.map((lesson) => (
                      <div
                        key={lesson.num}
                        onMouseMove={spotlight}
                        className="blog-spotlight blog-glass relative overflow-hidden rounded-2xl p-6"
                      >
                        <span
                          className="font-display block mb-4 blog-gradient-text"
                          style={{ fontSize: 40, lineHeight: 1 }}
                        >
                          {lesson.num.padStart(2, "0")}
                        </span>
                        <h3
                          className="font-heading mb-3"
                          style={{ fontSize: 18, lineHeight: 1.3, color: "hsl(var(--foreground))" }}
                        >
                          {lesson.title}
                        </h3>
                        {lesson.body && (
                          <p className="text-[15px]" style={{ lineHeight: 1.7 }}>
                            {renderInline(lesson.body)}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                );

              case "table": {
                const last = block.head.length - 1;
                return (
                  <div key={i} className="blog-glass rounded-2xl overflow-hidden my-10">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse min-w-[520px]">
                        <thead>
                          <tr>
                            {block.head.map((cell, j) => (
                              <th
                                key={j}
                                className="px-5 py-4 font-label"
                                style={{
                                  color: j === last ? "hsl(var(--accent-2))" : "hsl(var(--foreground))",
                                  background: j === last ? "hsl(var(--accent-2) / 0.08)" : undefined,
                                  borderBottom: "1px solid hsl(var(--border))",
                                  fontSize: 11,
                                }}
                              >
                                {cell}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.body.map((row, r) => (
                            <tr key={r} className="blog-row">
                              {row.map((cell, j) => (
                                <td
                                  key={j}
                                  className="px-5 py-3.5"
                                  style={{
                                    borderBottom:
                                      r === block.body.length - 1 ? undefined : "1px solid hsl(var(--border))",
                                    color:
                                      j === 0
                                        ? "hsl(var(--foreground))"
                                        : j === last
                                          ? "hsl(var(--foreground))"
                                          : undefined,
                                    fontWeight: j === 0 || j === last ? 500 : 400,
                                    background: j === last ? "hsl(var(--accent-2) / 0.05)" : undefined,
                                  }}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              }

              default:
                return (
                  <p key={i} className="mb-5 text-[17px]">
                    {renderInline(block.text)}
                  </p>
                );
            }
          })}

          {/* ---------- CTA ---------- */}
          <div className="blog-border-spin mt-20 rounded-2xl p-px">
            <div
              className="relative rounded-2xl px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
              style={{ background: "hsl(var(--background))" }}
            >
              <div>
                <p className="font-heading text-xl md:text-2xl mb-2" style={{ color: "hsl(var(--foreground))" }}>
                  Want to build something similar?
                </p>
                <p className="font-mono text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
                  I'm available for freelance projects.
                </p>
              </div>
              <a
                href="https://wa.me/918286075880?text=Hey%20Punit%2C%20I'd%20love%20to%20work%20with%20you%20on%20a%20project!"
                target="_blank"
                rel="noopener noreferrer"
                className="group font-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-full btn-primary transition-all duration-300 shrink-0"
              >
                Let's talk
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>

        {/* ---------- Table of contents ---------- */}
        {headings.length > 1 && (
          <aside className="hidden lg:block">
            <nav className="sticky top-28" aria-label="Table of contents">
              <p className="font-label mb-5" style={{ color: "hsl(var(--muted-foreground))", fontSize: 11 }}>
                On this page
              </p>
              <ul className="relative space-y-1">
                <span
                  className="absolute left-0 top-0 bottom-0 w-px"
                  style={{ background: "hsl(var(--border))" }}
                  aria-hidden="true"
                />
                {headings.map((h) => {
                  const active = h.id === activeId;
                  return (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo(h.id);
                        }}
                        className="relative block pl-4 py-1.5 text-[13px] transition-colors duration-300"
                        style={{
                          lineHeight: 1.4,
                          color: active ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
                        }}
                      >
                        <span
                          className="absolute left-0 top-1 bottom-1 w-px transition-all duration-300"
                          style={{
                            background: active
                              ? "linear-gradient(180deg, hsl(var(--primary)), hsl(var(--accent-2)))"
                              : "transparent",
                            boxShadow: active ? "0 0 8px hsl(var(--accent-2) / 0.8)" : undefined,
                          }}
                          aria-hidden="true"
                        />
                        {h.text}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
        )}
      </div>
    </article>
  );
}
