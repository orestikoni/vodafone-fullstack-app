"use client";

import React, { useMemo, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./mobile.css";

type Plan = {
  id: string;
  title: string;
  type: "prepaid" | "postpaid";
  price?: string; // display price like "Lekë 240/day"
  tag?: string;
  short: string;
  benefits: string[];
  details: string;
  badge?: string;
  highlight?: boolean;
};

const PLANS: Plan[] = [
  {
    id: "traveler",
    title: "Traveler Daily",
    type: "prepaid",
    price: "Lekë 240 / day", // ~ €2/day
    tag: "Short visits",
    short: "Daily data bundles, easy eSIM activation.",
    benefits: ["5 GB/day", "200 min local", "200 SMS"],
    details:
      "Perfect for tourists & short stays. Activate by eSIM QR or physical SIM. Optional auto-renew. Roaming daily rates apply in select countries.",
    badge: "Best for visitors",
  },
  {
    id: "starter",
    title: "Starter Prepaid",
    type: "prepaid",
    price: "Lekë 600 / 7 days", // ~ €5 per 7 days
    short: "Simple weekly bundle for light users.",
    benefits: ["3 GB", "100 min", "Unlimited WhatsApp"],
    details:
      "Simple weekly plan for local usage. Top-up anytime via My Vodafone app or in store.",
  },
  {
    id: "postplus",
    title: "Postpaid Plus",
    type: "postpaid",
    price: "Lekë 3,600 / mo", // ~ €29.99 / mo
    tag: "Heavy users",
    short: "Large data, device options & monthly billing.",
    benefits: ["50 GB high speed", "Unlimited calls & SMS", "Device financing"],
    details:
      "Monthly billing, device financing on 24–36 months, contract & ID required for activation.",
    highlight: true,
  },
  {
    id: "postlite",
    title: "Postpaid Light",
    type: "postpaid",
    price: "Lekë 1,800 / mo", // ~ €14.99 / mo
    short: "Affordable monthly plan with balanced data.",
    benefits: ["12 GB", "Unlimited SMS", "Roaming packs available"],
    details:
      "Flexible month-to-month plan with cheaper add-ons for travel periods.",
  },
];

export default function MobilePage() {
  const [tab, setTab] = useState<"all" | "prepaid" | "postpaid">("all");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [compare, setCompare] = useState<Record<string, boolean>>({});
  const [sort, setSort] = useState<"recommended" | "price-asc" | "price-desc">(
    "recommended"
  );
  const [checkoutPlan, setCheckoutPlan] = useState<Plan | null>(null);

  const visiblePlans = useMemo(() => {
    let list = PLANS.filter((p) => (tab === "all" ? true : p.type === tab));
    const lowPrice = (p: Plan) => {
      if (!p.price) return Infinity;
      const n = parseFloat(p.price.replace(/[^0-9.,]/g, "").replace(",", "."));
      return isNaN(n) ? Infinity : n;
    };
    if (q.trim()) {
      const search = q.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(search) ||
          p.short.toLowerCase().includes(search) ||
          (p.details && p.details.toLowerCase().includes(search))
      );
    }
    if (sort === "price-asc") list = list.sort((a, b) => lowPrice(a) - lowPrice(b));
    if (sort === "price-desc") list = list.sort((a, b) => lowPrice(b) - lowPrice(a));
    if (sort === "recommended") {
      list = list.sort((a, b) => (b.highlight ? 1 : 0) - (a.highlight ? 1 : 0));
    }
    return list;
  }, [tab, q, sort]);

  function toggleOpen(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  function toggleCompare(id: string) {
    setCompare((s) => {
      const next = { ...s };
      if (next[id]) delete next[id];
      else {
        const keys = Object.keys(next);
        if (keys.length >= 3) {
          delete next[keys[0]];
        }
        next[id] = true;
      }
      return next;
    });
  }

  const compared = useMemo(() => PLANS.filter((p) => compare[p.id]), [compare]);

  return (
    <div className="mobile-page">
      <Header />

      <main className="mp-main" id="main">
        {/* HERO */}
        <section className="mp-hero" aria-labelledby="mp-hero-title">
          <div className="mp-hero-media" role="img" aria-label="Mobile hero">
            <div className="mp-hero-overlay" />
            <div
              className="mp-hero-img"
              style={{ backgroundImage: "url('/assets/mobile-hero-2.jpg')" }}
            />
          </div>

          <div className="mp-hero-body">
            <h1 id="mp-hero-title" className="mp-title">
              Mobile plans & services
            </h1>
            <p className="mp-lead">
              Prepaid, postpaid, eSIM and fast support — find a plan and activate in minutes.
            </p>

            <div className="mp-hero-ctas">
              <button
                className="mp-cta-primary"
                onClick={() => {
                  const el = document.querySelector<HTMLInputElement>("#plan-search");
                  el?.focus();
                }}
              >
                Find a plan
              </button>
              <a className="mp-cta-ghost" href="/help-center#devices">
                eSIM & SIM guide
              </a>
            </div>

            <div className="mp-quick">
              <button
                className="chip"
                onClick={() => {
                  setTab("prepaid");
                }}
                aria-pressed={tab === "prepaid"}
                title="Show prepaid"
              >
                Prepaid
              </button>
              <button
                className="chip"
                onClick={() => {
                  setTab("postpaid");
                }}
                aria-pressed={tab === "postpaid"}
                title="Show postpaid"
              >
                Postpaid
              </button>

              <div className="search-wrap">
                <input
                  id="plan-search"
                  placeholder="Search plans, eSIM, roaming..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  aria-label="Search plans"
                />
                <select
                  aria-label="Sort plans"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as any)}
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: low → high</option>
                  <option value="price-desc">Price: high → low</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* PLANS GRID */}
        <section className="mp-section" aria-labelledby="plans-title">
          <div className="section-head">
            <h2 id="plans-title" className="section-title">Plans</h2>
            <p className="section-sub">Tap a card to reveal details — choose quickly or compare up to 3.</p>
          </div>

          <div className="plans-grid">
            {visiblePlans.map((p) => (
              <article
                key={p.id}
                className={`plan-card ${p.highlight ? "plan-highlight" : ""}`}
                aria-expanded={openId === p.id}
              >
                <header className="plan-top">
                  <div>
                    <div className="plan-title-row">
                      <h3 className="plan-title">{p.title}</h3>
                      {p.badge && <span className="plan-badge">{p.badge}</span>}
                    </div>
                    <div className="plan-short">{p.short}</div>
                  </div>

                  <div className="plan-right">
                    <div className="plan-price">{p.price ?? "Contact"}</div>
                    <div className="plan-tag">{p.tag}</div>
                  </div>
                </header>

                <ul className="plan-benefits" aria-hidden={openId !== p.id}>
                  {p.benefits.map((b, i) => (
                    <li key={i} className="benefit">{b}</li>
                  ))}
                </ul>

                <div className="plan-actions-row">
                  <div className="left-actions">
                    <label className="compare">
                      <input
                        type="checkbox"
                        checked={!!compare[p.id]}
                        onChange={() => toggleCompare(p.id)}
                        aria-label={`Compare ${p.title}`}
                      />
                      Compare
                    </label>
                    <button
                      className="btn-link"
                      onClick={() => toggleOpen(p.id)}
                      aria-expanded={openId === p.id}
                    >
                      {openId === p.id ? "Hide" : "Details"}
                    </button>
                  </div>

                  <div className="right-actions">
                    <button
                      className="btn-ghost"
                      onClick={() => setCheckoutPlan(p)}
                      aria-label={`Get ${p.title}`}
                    >
                      Get plan
                    </button>
                  </div>
                </div>

                {openId === p.id && (
                  <div className="plan-details" role="region" aria-live="polite">
                    <p>{p.details}</p>
                    <div className="plan-details-actions">
                      <button className="btn-outline" onClick={() => setCheckoutPlan(p)}>
                        Activate / Buy
                      </button>
                      <a className="link-muted" href="/help-center#roaming">Check roaming</a>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Compare strip */}
        {compared.length > 0 && (
          <section className="mp-section compare-section" aria-label="Compare selected plans">
            <div className="compare-head">
              <strong>Comparing {compared.length} plan{compared.length > 1 ? "s" : ""}</strong>
              <div className="compare-actions">
                <button
                  className="btn-outline"
                  onClick={() => {
                    setCompare({});
                  }}
                >
                  Clear
                </button>
                <button
                  className="btn-primary"
                  onClick={() => {
                    setCheckoutPlan(compared[0]);
                  }}
                >
                  Proceed
                </button>
              </div>
            </div>

            <div className="compare-grid">
              {compared.map((p) => (
                <div key={p.id} className="compare-card">
                  <h4>{p.title}</h4>
                  <div className="compare-price">{p.price}</div>
                  <ul>
                    {p.benefits.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Devices + eSIM */}
        <section className="mp-section" aria-labelledby="devices-title">
          <h2 id="devices-title" className="section-title">Devices & eSIM</h2>
          <p className="section-sub">Quick compatibility snapshot and how to activate eSIM.</p>

          <div className="device-row">
            <div className="device-card">
              <strong>iPhone / iOS</strong>
              <p>Recent models support eSIM — activation via QR code in Settings.</p>
              <a className="link-muted" href="/help-center#devices">eSIM guide</a>
            </div>

            <div className="device-card">
              <strong>Android</strong>
              <p>Many Android phones offer eSIM or dual SIM. Check model support in settings.</p>
              <a className="link-muted" href="/help-center#devices">eSIM guide</a>
            </div>
          </div>
        </section>

        {/* Roaming quick */}
        <section className="mp-section" aria-labelledby="roam-title">
          <h2 id="roam-title" className="section-title">Roaming</h2>
          <p className="section-sub">Short-term roaming packs and how to activate them while traveling.</p>
          <div className="roam-row">
            <div className="roam-card">
              <strong>Europe Pass</strong>
              <p>Daily & weekly roaming options for most EU countries.</p>
            </div>
            <div className="roam-card">
              <strong>Support</strong>
              <p>Chat on WhatsApp or call +355 68 205 0000 for roaming activation.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* SIMPLE CHECKOUT PANEL (inline modal style) */}
      {checkoutPlan && (
        <div className="checkout-overlay" role="dialog" aria-modal="true" aria-label="Checkout">
          <div className="checkout-panel">
            <header>
              <strong>Get {checkoutPlan.title}</strong>
              <button className="close" onClick={() => setCheckoutPlan(null)} aria-label="Close">✕</button>
            </header>

            <div className="checkout-body">
              <p>{checkoutPlan.short}</p>
              <div className="checkout-price">{checkoutPlan.price}</div>

              <div className="checkout-actions">
                <button
                  className="btn-primary"
                  onClick={() => {
                    window.location.href = "/help-center#esim";
                  }}
                >
                  Activate via eSIM
                </button>
                <a className="btn-outline" href="/stores">Find store</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
