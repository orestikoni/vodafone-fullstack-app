"use client";

import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./help.css";

export default function HelpCenterPage() {
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const quickActions = [
    { id: "trouble", title: "Troubleshooting", desc: "Fix connection & device issues" },
    { id: "account", title: "My Account", desc: "Manage SIM, profile and settings" },
    { id: "billing", title: "Billing & Payments", desc: "Top up, invoices and payments" },
    { id: "roaming", title: "Roaming & Travel", desc: "Activate roaming and check rates" },
    { id: "devices", title: "Devices & Setup", desc: "APN, SIM & device guides" },
    { id: "offers", title: "Offers & Promotions", desc: "Latest bundles and discounts" },
    { id: "stores", title: "Store Locator", desc: "Find a Vodafone store near you" },
    { id: "community", title: "Community & Guides", desc: "User guides and tips" }
  ];

  const faqs = [
    { q: "How can I check my remaining data?", a: "Dial *123# or open the My Vodafone app to see your remaining data and validity." },
    { q: "How do I enable mobile data on my phone?", a: "Go to Settings → Mobile Data (or Cellular) and toggle the data switch on. If needed, see 'Devices & Setup' for APN settings." },
    { q: "How do I top up credit?", a: "Top up via the My Vodafone app, a recharge voucher, or online banking; or use the Store Locator for in-person help." },
    { q: "What to do if calls fail but data works?", a: "Restart your device, check airplane mode, ensure network selection is automatic. If problem persists contact Support." }
  ];

  const filtered = quickActions.filter(a =>
    (a.title + " " + a.desc).toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="page">
      <Header />

      {/* Top hero image (like About page). Replace the path below with your chosen hero image. */}
      <section className="page-top-hero">
        <div
          className="hero-media"
          role="img"
          aria-label="Help Center hero image"
          style={{ backgroundImage: "url('/assets/help-hero.jpg')" }}
        />
      </section>

      <main className="main help-page">
        <section className="help-hero">
          <div className="help-hero-inner">
            <h1>Help Center</h1>
            <p className="lead">Find quick answers, guides and ways to contact support.</p>

            <div className="search-row">
              <input
                type="search"
                placeholder="Search help topics (e.g. roaming, top up, APN)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search help"
              />
              <button onClick={() => setQuery("")} aria-label="Clear search">Clear</button>
            </div>
          </div>
        </section>

        <section className="help-actions">
          <div className="help-grid">
            {filtered.map(a => (
              <article key={a.id} className="help-card" tabIndex={0} id={a.id}>
                <div className="help-icon" aria-hidden>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#e60000" strokeWidth="1.5" /></svg>
                </div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
                <a className="help-link" href={`#${a.id}`}>Explore</a>
              </article>
            ))}
          </div>
        </section>

        <section className="help-faqs">
          <div className="faq-wrap">
            <h2>Popular Questions</h2>

            <div className="faq-list">
              {faqs.map((f, i) => (
                <div key={i} className={`faq-row ${openFaq === i ? "open" : ""}`}>
                  <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    {f.q}
                    <span className="faq-arrow">{openFaq === i ? "▲" : "▼"}</span>
                  </button>

                  {openFaq === i && (
                    <div className="faq-a">
                      <p>{f.a}</p>
                      <div className="faq-help">
                        <span>Was this helpful?</span>
                        <div className="faq-buttons">
                          <button aria-label="Yes">👍</button>
                          <button aria-label="No">👎</button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="help-contact">
          <div className="contact-card">
            <h2>Need more help?</h2>
            <p>Contact us directly — choose your preferred method below.</p>

            <div className="contact-actions">
              <a className="contact-btn email" href="mailto:info.al@vodafone.com">Email Us</a>
              <a className="contact-btn whatsapp" href="https://wa.me/355682050000" target="_blank" rel="noreferrer">Chat on WhatsApp</a>
              <a className="contact-btn phone" href="tel:+355682050000">Call Us</a>
            </div>

            <p className="small">You can also visit our <a href="/stores">Store Locator</a> for in-person support.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
