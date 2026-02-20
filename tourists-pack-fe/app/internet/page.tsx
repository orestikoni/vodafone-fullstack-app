"use client";

import React, { useMemo, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./internet.css";

type Tip = {
  id: string;
  title: string;
  bullets: string[];
  highlight?: boolean;
};

type Pack = {
  id: string;
  name: string;
  price: string; // displayed in Lekë
  duration: string;
  data: string;
  extras?: string[];
  popular?: boolean;
  details?: string;
};

const TIPS: Tip[] = [
  {
    id: "wifi",
    title: "Prefer Wi-Fi when available",
    bullets: [
      "Wi-Fi saves mobile data and battery.",
      "Use trusted networks and avoid public hotspots for sensitive transactions.",
    ],
  },
  {
    id: "background",
    title: "Control background data",
    bullets: [
      "Disable background refresh for apps that don't need real-time updates.",
      "Restrict large app updates to Wi-Fi only.",
    ],
  },
  {
    id: "monitor",
    title: "Monitor usage",
    bullets: [
      "Check your remaining data in My Vodafone or dial *123#.",
      "Enable app-by-app data usage tracking to detect heavy consumers.",
    ],
    // highlight removed to avoid red accent/shadow for this tip
  },
  {
    id: "optimize",
    title: "Optimize streaming & downloads",
    bullets: [
      "Choose lower video quality when on mobile data.",
      "Use offline downloads for long trips.",
    ],
  },
];

const PACKS: Pack[] = [
  {
    id: "p1",
    name: "Daily Traveller",
    price: "Lekë 240 / day",
    duration: "Daily",
    data: "5 GB/day",
    extras: ["200 min local", "200 SMS"],
    popular: true,
    details:
      "Instant eSIM or physical SIM activation. Ideal for short stays. Optional auto-renew.",
  },
  {
    id: "p2",
    name: "Weekly Light",
    price: "Lekë 600 / 7 days",
    duration: "7 days",
    data: "3 GB",
    extras: ["100 min", "WhatsApp unlimited"],
    details: "Affordable weekly bundle for light local usage.",
  },
  {
    id: "p3",
    name: "Monthly Data 30",
    price: "Lekë 1,200 / mo",
    duration: "30 days",
    data: "30 GB",
    extras: ["Unlimited SMS"],
    details: "Good balance of data and price for monthly visitors or locals.",
  },
  {
    id: "p4",
    name: "Unlimited Plus",
    price: "Lekë 3,600 / mo",
    duration: "30 days",
    data: "Unlimited* (fair use)",
    extras: ["Priority support", "Device offers"],
    details: "For heavy users and families. Device financing available.",
    popular: true,
  },
];

export default function InternetPage() {
  const [openTip, setOpenTip] = useState<string | null>(null);
  const [openPack, setOpenPack] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [filterDuration, setFilterDuration] = useState<
    "all" | "daily" | "weekly" | "monthly"
  >("all");

  function toggleTip(id: string) {
    setOpenTip((prev) => (prev === id ? null : id));
  }

  function togglePack(id: string) {
    setOpenPack((prev) => (prev === id ? null : id));
  }

  const filteredPacks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PACKS.filter((p) => {
      if (filterDuration === "daily" && !p.duration.toLowerCase().includes("day"))
        return false;
      if (filterDuration === "weekly" && !p.duration.toLowerCase().includes("7"))
        return false;
      if (
        filterDuration === "monthly" &&
        !p.duration.toLowerCase().includes("30") &&
        !p.duration.toLowerCase().includes("month")
      )
        return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.data.toLowerCase().includes(q) ||
        (p.extras && p.extras.join(" ").toLowerCase().includes(q))
      );
    });
  }, [query, filterDuration]);

  return (
    <div className="internet-root">
      <Header />

      {/* HERO — image + title */}
      <section className="internet-hero" aria-labelledby="internet-hero-title">
        <div
          className="internet-hero-media"
          role="img"
          aria-label="Internet hero image"
          style={{ backgroundImage: "url('/assets/internet-hero.jpg')" }}
        />
        <div className="internet-hero-body">
          <h1 id="internet-hero-title" className="internet-title">
            Internet — tips & packages
          </h1>
          <p className="internet-lead">
            Easy tips to save data, quick package selection and fast activation options — everything in
            one place.
          </p>

          <div className="internet-hero-ctas">
            <a className="btn primary" href="#packages">
              See packages
            </a>
            <a className="btn outline" href="/help-center#roaming">
              Roaming info
            </a>
            <button
              className="btn ghost"
              onClick={() => {
                const el = document.querySelector<HTMLInputElement>("#internet-search");
                el?.focus();
              }}
            >
              Search packages
            </button>
          </div>

          <div className="internet-quick">
            <input
              id="internet-search"
              className="search"
              placeholder="Search packages or data (e.g. 5 GB, daily)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search internet packages"
            />

            <div className="filters" role="radiogroup" aria-label="Duration filter">
              <button
                className={`filter ${filterDuration === "all" ? "active" : ""}`}
                onClick={() => setFilterDuration("all")}
                aria-pressed={filterDuration === "all"}
              >
                All
              </button>
              <button
                className={`filter ${filterDuration === "daily" ? "active" : ""}`}
                onClick={() => setFilterDuration("daily")}
                aria-pressed={filterDuration === "daily"}
              >
                Daily
              </button>
              <button
                className={`filter ${filterDuration === "weekly" ? "active" : ""}`}
                onClick={() => setFilterDuration("weekly")}
                aria-pressed={filterDuration === "weekly"}
              >
                Weekly
              </button>
              <button
                className={`filter ${filterDuration === "monthly" ? "active" : ""}`}
                onClick={() => setFilterDuration("monthly")}
                aria-pressed={filterDuration === "monthly"}
              >
                Monthly
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <main className="internet-main">
        {/* Tips */}
        <section className="section tips-section" aria-labelledby="tips-title">
          <div className="section-head">
            <h2 id="tips-title" className="section-title">
              Internet usage tips
            </h2>
            <p className="section-sub">
              Short, actionable tips to keep data costs low and performance high.
            </p>
          </div>

          <div className="tips-grid">
            {TIPS.map((t) => (
              <article
                key={t.id}
                className={`tip-card ${t.highlight ? "tip-highlight" : ""} ${
                  openTip === t.id ? "open" : ""
                }`}
              >
                <header className="tip-head">
                  <h3 className="tip-title">{t.title}</h3>
                  <button
                    className="tip-toggle"
                    aria-expanded={openTip === t.id}
                    aria-controls={`tip-${t.id}`}
                    onClick={() => toggleTip(t.id)}
                  >
                    {openTip === t.id ? "Hide" : "View"}
                  </button>
                </header>

                <div id={`tip-${t.id}`} className="tip-body" aria-hidden={openTip !== t.id}>
                  <ul>
                    {t.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Packages */}
        <section id="packages" className="section packs-section" aria-labelledby="packs-title">
          <div className="section-head">
            <h2 id="packs-title" className="section-title">
              Internet packages
            </h2>
            <p className="section-sub">Fast pick — package cards, details and activation CTAs.</p>
          </div>

          <div className="packs-grid">
            {filteredPacks.map((p) => (
              <article key={p.id} className={`pack-card ${p.popular ? "pack-popular" : ""}`}>
                <div className="pack-top">
                  <div className="pack-left">
                    <div className="pack-name">{p.name}</div>
                    <div className="pack-meta">
                      {p.data} • {p.duration}
                    </div>
                  </div>

                  <div className="pack-right">
                    <div className="pack-price">{p.price}</div>
                    {p.popular && <div className="pill">Popular</div>}
                  </div>
                </div>

                <div className="pack-extras">
                  {p.extras?.map((e, i) => (
                    <span className="extra" key={i}>
                      {e}
                    </span>
                  ))}
                </div>

                <div className="pack-actions">
                  <button
                    className="btn outline"
                    aria-expanded={openPack === p.id}
                    onClick={() => togglePack(p.id)}
                  >
                    {openPack === p.id ? "Less" : "Details"}
                  </button>

                  <a className="btn primary" href="/help-center#esim" aria-label={`Activate ${p.name}`}>
                    Activate
                  </a>
                </div>

                {openPack === p.id && (
                  <div className="pack-details" role="region" aria-live="polite">
                    <p>{p.details}</p>
                    <div className="pack-details-row">
                      <a className="link-muted" href="/help-center#packages">
                        Check terms
                      </a>
                      {/* removed "Get in-store" link per request */}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          {filteredPacks.length === 0 && (
            <div className="empty">
              <p>No packages found — try a different keyword or filter.</p>
            </div>
          )}
        </section>

        {/* Quick support */}
        <section className="section support-section" aria-labelledby="support-title">
          <h2 id="support-title" className="section-title">
            Need help?
          </h2>
          <p className="section-sub">Contact support for activation, troubleshooting or billing.</p>

          <div className="support-actions">
            <a className="btn outline" href="mailto:info.al@vodafone.com">
              Email
            </a>
            <a className="btn outline" href="https://wa.me/355682050000" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            {/* "Find store" removed per request */}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
