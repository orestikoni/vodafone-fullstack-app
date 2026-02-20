"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./tourist-pack.css";

type CountryPack = {
  id: string;
  country: string;
  region: string;
  priceLek: number;
  currency: string;
  days: number;
  dataGB: number;
  callsIncluded: string;
  img: string; // path in /public/assets/
  tag?: string;
  short: string;
  description: string;
};

const PACKS: CountryPack[] = [
  {
    id: "al",
    country: "Albania",
    region: "Balkans",
    priceLek: 1990,
    currency: "Lek",
    days: 14,
    dataGB: 20,
    callsIncluded: "200 min local",
    img: "/assets/tp-albania.jpg",
    tag: "Popular",
    short: "Local-friendly plan for short stays.",
    description:
      "SIM with 20 GB data, local minutes and SMS. Instant activation at arrival — perfect for sightseeing and staying connected.",
  },
  {
    id: "gr",
    country: "Greece",
    region: "Schengen",
    priceLek: 4990,
    currency: "Lek",
    days: 30,
    dataGB: 40,
    callsIncluded: "Unlimited in EU",
    img: "/assets/tp-greece.jpg",
    tag: "Best value",
    short: "Good coverage across islands & mainland.",
    description:
      "40 GB data with strong coastal coverage. Roaming included across EU zones and complimentary eSIM option for modern devices.",
  },
  {
    id: "it",
    country: "Italy",
    region: "Schengen",
    priceLek: 6990,
    currency: "Lek",
    days: 30,
    dataGB: 50,
    callsIncluded: "Unlimited in EU",
    img: "/assets/tp-italy.jpg",
    tag: "Traveler",
    short: "50 GB with fast LTE & 5G where available.",
    description: "High-data plan for longer stays and streaming. Includes optional hotspot add-on and quick top-up via app.",
  },
  {
    id: "fr",
    country: "France",
    region: "Schengen",
    priceLek: 7490,
    currency: "Lek",
    days: 30,
    dataGB: 45,
    callsIncluded: "Unlimited in EU",
    img: "/assets/tp-france.jpg",
    short: "Great for urban travelers and city trips.",
    description:
      "Balanced plan with local minutes, generous data, and easy eSIM activation for supported phones.",
  },
  {
    id: "es",
    country: "Spain",
    region: "Schengen",
    priceLek: 6590,
    currency: "Lek",
    days: 30,
    dataGB: 40,
    callsIncluded: "Unlimited in EU",
    img: "/assets/tp-spain.jpg",
    short: "Works well across coast and cities.",
    description:
      "Includes 40 GB, good roaming for EU trips, and flexible extensions for longer stays.",
  },
  {
    id: "uk",
    country: "United Kingdom",
    region: "International",
    priceLek: 7990,
    currency: "Lek",
    days: 30,
    dataGB: 35,
    callsIncluded: "Local & UK minutes",
    img: "/assets/tp-uk.jpg",
    short: "Great for business and leisure travel.",
    description:
      "Reliable coverage across major cities; eSIM & physical SIM options available. Check roaming rules for post-Brexit stays.",
  },
];

function formatLek(amount?: number) {
  if (amount === undefined || amount === null) return "- Lek";
  return new Intl.NumberFormat("sq-AL").format(amount) + " Lek";
}

export default function TouristPackPage() {
  // UI state
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<"All" | string>("All");
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");
  const [sort, setSort] = useState<"popular" | "price-asc" | "price-desc">("popular");
  const [selected, setSelected] = useState<CountryPack | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  // derived
  const regions = useMemo(() => ["All", ...Array.from(new Set(PACKS.map((p) => p.region)))], []);
  const numericPrices = PACKS.map((p) => p.priceLek).filter(Boolean);
  const minAvailable = numericPrices.length ? Math.min(...numericPrices) : 0;
  const maxAvailable = numericPrices.length ? Math.max(...numericPrices) : 0;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PACKS.filter((p) => {
      if (region !== "All" && p.region !== region) return false;
      if (q && !(`${p.country} ${p.short} ${p.description}`.toLowerCase().includes(q))) return false;
      if (minPrice !== "" && p.priceLek < Number(minPrice)) return false;
      if (maxPrice !== "" && p.priceLek > Number(maxPrice)) return false;
      return true;
    });
    if (sort === "price-asc") list = list.sort((a, b) => a.priceLek - b.priceLek);
    if (sort === "price-desc") list = list.sort((a, b) => b.priceLek - a.priceLek);
    return list;
  }, [query, region, minPrice, maxPrice, sort]);

  // modal open state side-effects
  useEffect(() => {
    if (selected) {
      // lock scroll & focus close button
      document.body.style.overflow = "hidden";
      setTimeout(() => closeBtnRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
    }
  }, [selected]);

  // close modal on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // small hero carousel state (auto-play)
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % 3), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <Header />
      <main className="tp-root" aria-labelledby="tp-title">
        {/* HERO: small carousel */}
        <section className="tp-hero">
          <div className="tp-hero-inner">
            <div className="tp-hero-carousel" aria-hidden>
              <div className={`slide ${slide === 0 ? "on" : ""}`} style={{ backgroundImage: "url('/assets/tp-slide1.jpg')" }}>
                <div className="slide-cap">
                  <h2>Stay connected across Europe</h2>
                  <p>Prepaid & eSIM packs with clear prices in Albanian Lekë.</p>
                </div>
              </div>

              <div className={`slide ${slide === 1 ? "on" : ""}`} style={{ backgroundImage: "url('/assets/tp-slide2.jpg')" }}>
                <div className="slide-cap">
                  <h2>Quick activation</h2>
                  <p>Instant eSIM activation or pick up a physical SIM on arrival.</p>
                </div>
              </div>

              <div className={`slide ${slide === 2 ? "on" : ""}`} style={{ backgroundImage: "url('/assets/tp-slide3.jpg')" }}>
                <div className="slide-cap">
                  <h2>Plans for every trip</h2>
                  <p>Short stays or long visits — pick what fits your travel style.</p>
                </div>
              </div>
            </div>

            <div className="tp-hero-actions">
              <h1 id="tp-title">Tourist Pack</h1>
              <p className="tp-sub">Choose a country, see clear pack specs and activate instantly.</p>
            </div>
          </div>
        </section>

        {/* Search + inline filters (horizontally under search) */}
        <section className="tp-controls" aria-label="Search and filters">
          <div className="search-row">
            <div className="search-box">
              <svg className="icon" viewBox="0 0 24 24" aria-hidden>
                <path fill="currentColor" d="M21 21l-4.35-4.35M10.5 18A7.5 7.5 0 1 1 10.5 3a7.5 7.5 0 0 1 0 15z" />
              </svg>
              <input
                aria-label="Search countries or features"
                placeholder="Search country (e.g. Italy, Greece) or keyword (e.g. eSIM)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button className="clear" aria-label="Clear search" onClick={() => setQuery("")}>
                  ✕
                </button>
              )}
            </div>

            <div className="controls-right">
              <select value={sort} onChange={(e) => setSort(e.target.value as any)} aria-label="Sort packs">
                <option value="popular">Sort by: Popular</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
              </select>
            </div>
          </div>

          <div className="filters-inline">
            <div className="chip-list" role="list">
              {regions.map((r) => (
                <button
                  key={r}
                  className={`chip ${r === region ? "active" : ""}`}
                  onClick={() => setRegion(r)}
                  aria-pressed={r === region}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="price-inline">
              <input
                type="number"
                className="price-input"
                placeholder={String(minAvailable)}
                value={minPrice as any}
                onChange={(e) => setMinPrice(e.target.value === "" ? "" : Number(e.target.value))}
                aria-label="Minimum price (Lek)"
              />
              <span className="dash">—</span>
              <input
                type="number"
                className="price-input"
                placeholder={String(maxAvailable)}
                value={maxPrice as any}
                onChange={(e) => setMaxPrice(e.target.value === "" ? "" : Number(e.target.value))}
                aria-label="Maximum price (Lek)"
              />
              <button className="apply" onClick={() => { /* filters are live */ }} aria-hidden>
                Apply
              </button>
            </div>
          </div>
        </section>

        {/* Results bar */}
        <section className="tp-results">
          <div className="results-head">
            <div className="count">{results.length} pack{results.length !== 1 ? "s" : ""}</div>

            <div className="applied">
              {query && <span className="pill">Query: “{query}” <button onClick={() => setQuery("")}>✕</button></span>}
              {region !== "All" && <span className="pill">Region: {region} <button onClick={() => setRegion("All")}>✕</button></span>}
              {(minPrice !== "" || maxPrice !== "") && <span className="pill">Price filter active <button onClick={() => { setMinPrice(""); setMaxPrice(""); }}>✕</button></span>}
            </div>
          </div>

          {/* Grid of cards */}
          <div className="tp-grid" role="list">
            {results.map((p) => (
              <article key={p.id} className="tp-card" aria-labelledby={`title-${p.id}`}>
                <div className="media" style={{ backgroundImage: `url(${p.img})` }} role="img" aria-label={`${p.country} photo`} />
                <div className="card-body">
                  <div className="card-top">
                    <h3 id={`title-${p.id}`}>{p.country}</h3>
                    <div className="badge">{formatLek(p.priceLek)}</div>
                  </div>

                  <div className="card-sub">{p.short}</div>

                  <div className="card-meta">
                    <div>{p.dataGB} GB • {p.days} days</div>
                    <div className="muted">{p.callsIncluded}</div>
                  </div>

                  <div className="card-actions">
                    <button className="btn-outline" onClick={() => setSelected(p)} aria-label={`View details for ${p.country}`}>
                      View details
                    </button>
                    <Link href={`/activate?country=${p.id}`} className="btn-primary" aria-label={`Activate ${p.country} pack`}>
                      Activate
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Modal / Expanded card */}
        {selected && (
          <div className="tp-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="tp-modal-panel">
              <button ref={closeBtnRef} className="modal-close" aria-label="Close" onClick={() => setSelected(null)}>
                ✕
              </button>

              <div className="modal-grid">
                <div className="modal-media" style={{ backgroundImage: `url(${selected.img})` }} role="img" aria-label={`${selected.country} large photo`} />
                <div className="modal-body">
                  <h2 id="modal-title">{selected.country} — {formatLek(selected.priceLek)}</h2>
                  <p className="muted">{selected.short}</p>

                  <div className="specs">
                    <div><strong>Data</strong><span>{selected.dataGB} GB</span></div>
                    <div><strong>Duration</strong><span>{selected.days} days</span></div>
                    <div><strong>Calls</strong><span>{selected.callsIncluded}</span></div>
                  </div>

                  <p className="modal-desc">{selected.description}</p>

                  <div className="modal-actions">
                    <Link href={`/activate?country=${selected.id}`} className="btn-primary">Activate</Link>
                    <button className="btn-outline" onClick={() => setSelected(null)}>Close</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
