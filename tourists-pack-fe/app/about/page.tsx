"use client";

import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./about.css";

type InfoCard = {
  id: string;
  title: string;
  image: string;
  summary: string;
  details: string;
};

const CARDS: InfoCard[] = [
  {
    id: "who",
    title: "Who Are We",
    image: "/assets/info-who.jpg",
    summary: "Part of the global Vodafone Group — bringing connectivity to Albania.",
    details:
      "Vodafone Albania is part of the global Vodafone Group, one of the world’s leading telecommunications companies. Since our arrival in Albania, we’ve been dedicated to bringing cutting-edge technology and outstanding customer service to individuals and businesses across the country. Our goal is to connect people, ideas, and communities in ways that drive growth, innovation, and a brighter future for Albania.",
  },
  {
    id: "mission",
    title: "Our Mission",
    image: "/assets/info-mission.png",
    summary: "We believe in the power of connectivity to enrich lives.",
    details:
      "At Vodafone Albania, we believe in the power of connectivity. Our mission is to enrich lives by providing reliable, high-quality telecommunications services that empower people to stay connected with what matters most. Whether it’s through mobile, internet, or business solutions, we strive to ensure our customers can enjoy seamless, secure, and innovative digital experiences.",
  },
  {
    id: "services",
    title: "Our Services",
    image: "/assets/info-services.png",
    summary: "Mobile, fixed internet, business solutions and digital services.",
    details:
      "Vodafone Albania offers a range of services to meet the diverse needs of our customers, including:\n\n• Mobile Services: Fast and reliable mobile coverage with a variety of prepaid and postpaid plans.\n\n• Fixed Internet & Broadband: Secure home internet services that deliver great speeds.\n\n• Business Solutions: Tailored connectivity, cloud, and communication services for businesses.\n\n• Digital Innovations: From 4G and 5G to IoT and future-ready technologies, we are leading the way in digital transformation.",
  },
  {
    id: "support",
    title: "Customer Support",
    image: "/assets/info-support.jpg",
    summary: "24/7 support, in-store help, and easy activation options.",
    details:
      "We provide friendly in-store and online support for activation, troubleshooting, and plan advice. Choose eSIM for instant activation or visit one of our stores for hands-on help. Support channels include 24/7 chat, phone lines, and in-store experts.",
  },
];

export default function AboutPage() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="about-page">
      <Header />

      <main className="about-main" id="main">
        <section className="about-hero" aria-labelledby="about-hero-title">
          <div
            className="hero-media"
            role="img"
            aria-label="Main Vodafone Albania image"
          />
        </section>

        <section className="about-content">
          <div className="info-column" aria-label="Vodafone feature cards">
            <h2 className="section-heading">About Vodafone Albania</h2>

            <div className="cards-grid">
              {CARDS.map((card) => {
                const isOpen = openId === card.id;
                return (
                  <article
                    key={card.id}
                    className={`info-card ${isOpen ? "open" : ""}`}
                    aria-expanded={isOpen}
                  >
                    <div
                      className="card-media"
                      style={{ backgroundImage: `url(${card.image})` }}
                      role="img"
                      aria-label={card.title}
                    />
                    <div className="card-main">
                      <div className="card-row">
                        <h3 className="card-title">{card.title}</h3>

                        <button
                          className="card-toggle"
                          aria-label={isOpen ? `Close ${card.title}` : `Open ${card.title}`}
                          aria-expanded={isOpen}
                          onClick={() => setOpenId(isOpen ? null : card.id)}
                        >
                          <span className="arrow" aria-hidden />
                        </button>
                      </div>

                      <p className="card-short">{card.summary}</p>

                      <div className="card-details" aria-hidden={!isOpen}>
                        {card.details.split("\n").map((line, idx) =>
                          line.trim() ? (
                            <p key={idx} className="card-detail-line">
                              {line}
                            </p>
                          ) : (
                            <br key={idx} />
                          )
                        )}
                        {/* buttons removed as requested */}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* RIGHT: HQ map + contact */}
          <aside className="map-column" aria-label="Headquarters and contact">
            <div className="map-card">
              <div className="map-head">
                <h3>Vodafone Albania — Headquarters</h3>
                <p className="muted">Rruga Pavarësia 61, Kashar, Tiranë 1001</p>
              </div>

              <div className="map-wrap" role="region" aria-label="Vodafone Albania HQ location">
                <iframe
                  title="Vodafone Albania HQ - Rruga Pavarësia 61"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(
                    "Rruga Pavarësia 61, Kashar, Tiranë 1001, Albania"
                  )}&output=embed`}
                  loading="lazy"
                />
              </div>

              <div className="map-actions">
                <a
                  className="btn btn-outline"
                  href="https://maps.app.goo.gl/QqpxFYu4U9Vqx1637"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Maps
                </a>
                <a className="btn btn-primary" href="/contact">
                  Contact HQ
                </a>
              </div>

              <div className="contact-mini">
                <div>
                  <strong>Phone</strong> <a href="tel:+355672000000">+355 69 9000 140</a>
                </div>
                <div>
                  <strong>Email</strong> <a href="mailto:touristpacks@vodafone.al">nakontaktoni@vodafone.com</a>
                </div>
                <div>
                  <strong>Hours</strong> <span>Mon–Sat 09:00–17:30</span>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
}

