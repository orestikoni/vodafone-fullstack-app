"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./fits-tv.css";

type InternetPlan = {
  id: string;
  name: string;
  speed: number;
  unlimited: boolean;
  price: number;
  modemIncluded: boolean;
};

const INTERNET_PLANS: InternetPlan[] = [
  { id: "i1", name: "Essential", speed: 100, unlimited: true, price: 19, modemIncluded: true },
  { id: "i2", name: "Plus", speed: 300, unlimited: true, price: 29, modemIncluded: true },
  { id: "i3", name: "Fiber Max", speed: 1000, unlimited: true, price: 49, modemIncluded: true },
];

const TV_PACKAGES = [
  { id: "t1", name: "Core TV", channels: 120, apps: ["YouTube"], features: ["HD", "DVR"] },
  { id: "t2", name: "Cinema", channels: 180, apps: ["Netflix", "YouTube"], features: ["4K", "On-demand"] },
  { id: "t3", name: "Family", channels: 100, apps: ["Disney+"], features: ["Kids", "Record"] },
];

const SLIDES = [
  { id: "s1", title: "Fast Fibre to your Home", subtitle: "Gigabit speeds and rock-solid reliability", img: "/assets/fits-slide1.jpg" },
  { id: "s2", title: "Cinematic TV Experience", subtitle: "Live channels + streaming apps in one place", img: "/assets/fits-slide2.jpg" },
  { id: "s3", title: "Bundles that Save", subtitle: "Mix internet, TV and mobile and keep more", img: "/assets/fits-slide3.jpg" },
];

export default function FitsTvPage() {
  const [tab, setTab] = useState<"internet" | "tv">("internet");
  const [speedFilter, setSpeedFilter] = useState(300);
  const [faqOpen, setFaqOpen] = useState<Record<string, boolean>>({});

  // carousel state
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const autoplayRef = useRef<number | null>(null);

  const matchingPlans = useMemo(() => INTERNET_PLANS.filter((p) => p.speed >= speedFilter), [speedFilter]);

  // autoplay (transform based)
  useEffect(() => {
    if (paused) return;
    autoplayRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 4200);
    return () => {
      if (autoplayRef.current) window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    };
  }, [paused]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % SLIDES.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function toggleFaq(id: string) {
    setFaqOpen((s) => ({ ...s, [id]: !s[id] }));
  }

  return (
    <>
      <Header />

      <main className="fits-page" aria-labelledby="fits-heading">
        {/* CAROUSEL */}
        <section
          className="carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-roledescription="carousel"
        >
          <div
            className="carousel-inner"
            style={{ width: `${SLIDES.length * 100}%`, transform: `translateX(-${index * (100 / SLIDES.length)}%)` }}
          >
            {SLIDES.map((s) => (
              <div key={s.id} className="carousel-slide" style={{ width: `${100 / SLIDES.length}%`, backgroundImage: `url(${s.img})` }}>
                <div className="carousel-caption">
                  <h2>{s.title}</h2>
                  <p>{s.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="carousel-controls" role="group" aria-label="Carousel controls">
            <button className="carousel-prev" aria-label="Previous slide" onClick={() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)}>‹</button>

            <div className="carousel-indicators" role="tablist">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  className={`indicator ${i === index ? "on" : ""}`}
                  aria-selected={i === index}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>

            <button className="carousel-next" aria-label="Next slide" onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}>›</button>
          </div>
        </section>

        {/* HERO */}
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 id="fits-heading">Bring the world home — Vodafone Internet & TV</h1>
              <p className="lead">Reliable fibre & broadband, a beautiful TV experience and flexible bundles — installation and support included.</p>

              <div className="hero-ctas">
                <button className={`btn primary ${tab === "internet" ? "active" : ""}`} onClick={() => setTab("internet")}>Internet plans</button>
                <button className={`btn outline ${tab === "tv" ? "active" : ""}`} onClick={() => setTab("tv")}>TV packages</button>
              </div>

              <div className="hero-mini">
                <div><strong>Free installation</strong><span>On selected plans</span></div>
                <div><strong>App-managed</strong><span>Control Wi-Fi & devices</span></div>
                <div><strong>24/7 support</strong><span>Chat & phone</span></div>
              </div>
            </div>

            <div className="hero-media">
              <img src="/fits-hero.jpg" alt="Family watching TV in a cozy living room" className="hero-image" />
            </div>
          </div>
        </section>

        {/* INTERNET PLANS */}
        <section className="section" id="internet">
          <div className="section-head">
            <h2>Internet plans</h2>

            <div className="speed-filter">
              <label htmlFor="speed">Minimum speed</label>
              <div className="speed-row">
                <input id="speed" className="range" type="range" min={50} max={1000} step={50} value={speedFilter} onChange={(e) => setSpeedFilter(Number(e.target.value))} />
                <div className="speed-pill">{speedFilter} Mbps</div>
              </div>
            </div>
          </div>

          <div className="plans-list">
            {matchingPlans.map((p) => (
              <article key={p.id} className="plan-card">
                <div className="plan-top">
                  <div>
                    <h3>{p.name}</h3>
                    <div className="speed">{p.speed} Mbps</div>
                  </div>
                  <div className="price-tag">€{p.price}/mo</div>
                </div>

                <ul className="plan-meta">
                  <li>{p.unlimited ? "Unlimited data" : "Measured data"}</li>
                  <li>{p.modemIncluded ? "Modem included" : "Bring your own"}</li>
                </ul>

                <div className="plan-actions">
                  <a className="btn small outline" href="/contact">Order info</a>
                  <a className="btn small primary" href="/contact">Get started</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TV PACKAGES */}
        <section className="section tv-section" id="tv">
          <div className="section-head">
            <h2>Vodafone TV</h2>
            <p className="sub">A cinematic experience at home — live channels, streaming apps and advanced features.</p>
          </div>

          <div className="tv-row">
            {TV_PACKAGES.map((pkg) => (
              <article key={pkg.id} className="tv-card">
                <div className="tv-thumb" aria-hidden style={{ backgroundImage: `url(/assets/tv-${pkg.id}.jpg)` }} />
                <div className="tv-body">
                  <h3>{pkg.name}</h3>
                  <div className="tv-meta">{pkg.channels} channels • {pkg.apps.join(", ")} • {pkg.features.join(" • ")}</div>
                  <div className="tv-actions">
                    <button className="btn small outline">See channels</button>
                    <button className="btn small">Watch demo</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* HELP / FAQ (help actions removed as requested) */}
        <section className="section help">
          <h2>Installation & Help</h2>

          <div className="faq">
            <div className="faq-item">
              <button className="faq-q" onClick={() => toggleFaq("f1")}>How long does installation take? <span>{faqOpen["f1"] ? "−" : "+"}</span></button>
              {faqOpen["f1"] && <div className="faq-a">Typical installation is 1–3 business days depending on availability and your address.</div>}
            </div>

            <div className="faq-item">
              <button className="faq-q" onClick={() => toggleFaq("f2")}>What equipment is included? <span>{faqOpen["f2"] ? "−" : "+"}</span></button>
              {faqOpen["f2"] && <div className="faq-a">We provide a modem/router or TV set-top box depending on your plan. Options available if you prefer to use your own device.</div>}
            </div>

            <div className="faq-item">
              <button className="faq-q" onClick={() => toggleFaq("f3")}>Can I keep my old provider number? <span>{faqOpen["f3"] ? "−" : "+"}</span></button>
              {faqOpen["f3"] && <div className="faq-a">Yes — number porting is supported. We will guide you through the paperwork.</div>}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}


