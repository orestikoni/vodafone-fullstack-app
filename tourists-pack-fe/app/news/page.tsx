"use client";

import { useMemo, useState } from "react";
import "../styles.css";
import "./news.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

type Article = {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  image?: string;
};

const ARTICLES: Article[] = [
  {
    id: "n1",
    title: "New Tourist Packs — Summer 2025",
    category: "Products",
    date: "2025-06-01",
    excerpt:
      "We launched new packages for summer travelers — more data and better roaming rates across Europe.",
    content:
      "We have launched our 2025 Summer Tourist Packs with increased data allowances and improved roaming rates for popular destinations. Activation is instant and can be done through the My Vodafone app or in-store. Enjoy special discounts for group purchases and family bundles. Terms and conditions apply.",
    image: "/assets/news-pack.png",
  },
  {
    id: "n2",
    title: "Network Upgrade in Coastal Areas",
    category: "Network",
    date: "2025-05-18",
    excerpt:
      "Planned capacity upgrades in coastal cities to improve data performance during peak hours.",
    content:
      "Over the next 3 months we will upgrade several base-stations on the coast to improve capacity during touristic season. Some short maintenance windows may occur; customers will be notified via SMS. Our goal is faster speeds and fewer congestions when you need them most.",
    image: "/assets/news-network.png",
  },
  {
    id: "n3",
    title: "How to Save Data While Traveling",
    category: "Guides",
    date: "2025-04-28",
    excerpt:
      "Simple tips to reduce cellular data usage and stay connected for less while abroad.",
    content:
      "Turn off background app refresh, use Wi-Fi where available, compress images when sharing, and choose lower streaming quality. You can also buy short-term data boosters in the app. Following these steps will help you stay within your allowance and avoid overage charges.",
    image: "/assets/news-tips.png",
  },
];

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export default function NewsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(6);
  const [openArticle, setOpenArticle] = useState<Article | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(ARTICLES.map((a) => a.category)));
    return ["All", ...cats];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      const matchesCat = category === "All" || a.category === category;
      const matchesQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [query, category]);

  const canLoadMore = visible < filtered.length;

  return (
    <div className="page">
      <Header />

      {/* Top hero image (like About page). Replace the path below with your desired hero image. */}
      <section className="page-top-hero">
        <div
          className="hero-media"
          role="img"
          aria-label="News hero image"
          style={{ backgroundImage: "url('/assets/news-hero.jpg')" }}
        />
      </section>

      <main className="main news-page">
        <section className="news-hero">
          <div className="news-hero-inner">
            <h1>Latest News & Updates</h1>
            <p className="news-lead">
              Announcements, guides and offers — everything you need to stay informed.
            </p>

            <div className="news-controls">
              <input
                type="search"
                placeholder="Search news, guides or announcements..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search news"
              />

              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="news-grid-wrap">
          <div className="news-grid">
            {filtered.slice(0, visible).map((a) => (
              <article key={a.id} className="news-card">
                <div
                  className="news-image"
                  style={{
                    backgroundImage: a.image ? `url(${a.image})` : `linear-gradient(90deg,#eee,#f7f7f7)`,
                  }}
                />
                <div className="news-body">
                  <div className="news-meta">
                    <span className="news-category">{a.category}</span>
                    <time className="news-date" dateTime={a.date}>
                      {formatDate(a.date)}
                    </time>
                  </div>
                  <h3 className="news-title">{a.title}</h3>
                  <p className="news-excerpt">{a.excerpt}</p>

                  <div className="news-actions">
                    <button className="btn-link" onClick={() => setOpenArticle(a)}>
                      Read more
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="news-empty">
              <p>No results — try different keywords or category.</p>
            </div>
          )}

          <div className="news-load">
            {canLoadMore ? (
              <button className="btn-primary" onClick={() => setVisible((v) => v + 6)}>
                Load more
              </button>
            ) : (
              filtered.length > 0 && <div className="end-note">You’ve reached the end.</div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      {openArticle && (
        <div
          className="article-modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpenArticle(null)}
        >
          <article className="article-modal" onClick={(e) => e.stopPropagation()}>
            <header className="article-header">
              <h2>{openArticle.title}</h2>
              <div className="article-meta">
                <span className="news-category">{openArticle.category}</span>
                <time>{formatDate(openArticle.date)}</time>
              </div>
              <button className="modal-close" onClick={() => setOpenArticle(null)} aria-label="Close">
                ✖
              </button>
            </header>

            {openArticle.image && <div className="article-image" style={{ backgroundImage: `url(${openArticle.image})` }} />}

            <div className="article-content">
              <p>{openArticle.content}</p>
            </div>

            <footer className="article-footer">
              <button className="btn-primary" onClick={() => setOpenArticle(null)}>
                Close
              </button>
            </footer>
          </article>
        </div>
      )}
    </div>
  );
}

