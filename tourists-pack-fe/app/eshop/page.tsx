"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./eshop.css";

type Product = {
  id: string;
  title: string;
  subtitle?: string;
  priceLek?: number;
  category?: string;
  image?: string;
  tags?: string[];
  monthly?: string;
  spec?: string;
};

const CATEGORIES = ["All", "Smartphones", "Tablets", "Accessories", "Smart Devices"];

function deterministicFormat(number?: number | null) {
  if (number === 0) return "Contact for price";
  if (number === undefined || number === null) return "- Lekë";
  return new Intl.NumberFormat("en-US").format(number) + " Lekë";
}

export default function EshopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");
  const [sort, setSort] = useState<"relevance" | "price-asc" | "price-desc">("relevance");
  const [preview, setPreview] = useState<Product | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [adding, setAdding] = useState<Record<string, boolean>>({});
  const [toasts, setToasts] = useState<{ id: number; type: "success" | "error" | "info"; text: string }[]>([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("http://localhost:8080/api/products");
        if (!res.ok) {
          // backend returned an error — show empty list
          setProducts([]);
          setLoading(false);
          return;
        }
        const data = await res.json();
        if (!mounted) return;
        if (Array.isArray(data)) {
          setProducts(
            data.map((d: any) => ({
              id: String(d.id),
              title: d.title,
              subtitle: d.subtitle,
              priceLek: d.priceLek ?? d.price,
              category: d.category,
              image: d.image,
              tags: d.tags,
              monthly: d.monthly,
              spec: d.spec,
            }))
          );
        } else {
          setProducts([]);
        }
      } catch (err) {
        // network/backend down -> empty list
        setProducts([]);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (preview) {
      setTimeout(() => closeBtnRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [preview]);

  const numericPrices = products.map((p) => p.priceLek ?? 0).filter(Boolean);
  const minAvailable = numericPrices.length ? Math.min(...numericPrices) : 0;
  const maxAvailable = numericPrices.length ? Math.max(...numericPrices) : 0;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (q && !(`${p.title} ${p.subtitle ?? ""}`.toLowerCase().includes(q))) return false;
      if (minPrice !== "" && (p.priceLek ?? 0) < Number(minPrice)) return false;
      if (maxPrice !== "" && (p.priceLek ?? 0) > Number(maxPrice)) return false;
      return true;
    });
    if (sort === "price-asc") list = list.sort((a, b) => (a.priceLek ?? 0) - (b.priceLek ?? 0));
    if (sort === "price-desc") list = list.sort((a, b) => (b.priceLek ?? 0) - (a.priceLek ?? 0));
    return list;
  }, [products, query, category, minPrice, maxPrice, sort]);

  const clearAll = () => {
    setQuery("");
    setCategory("All");
    setMinPrice("");
    setMaxPrice("");
  };

  const pushToast = (text: string, type: "success" | "error" | "info" = "info", ttl = 3000) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((s) => [...s, { id, text, type }]);
    setTimeout(() => setToasts((s) => s.filter((t) => t.id !== id)), ttl);
  };

// inside EshopPage component
async function handleAddToCart(productId: string, quantity = 1) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  // only dispatch — AddToCart will do the backend POST and keep the cart authoritative
  window.dispatchEvent(new CustomEvent("cart:add", {
    detail: {
      id: product.id,
      title: product.title,
      priceLek: product.priceLek,
      image: product.image,
      quantity,
    }
  }));
}

  return (
    <>
      <Header />
      <main className="eshop-root" aria-labelledby="eshop-heading">
        <div className="eshop-container">
          <div className="eshop-top">
            <div>
              <h1 id="eshop-heading" className="title">E-Shop</h1>
            </div>

            <div className="search-area">
              <div className="search-box">
                <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                  <path fill="currentColor" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z" />
                </svg>
                <input className="search-input-lg" placeholder="Search products (e.g. iPhone, Galaxy, Watch)" aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
                {query && <button className="clear-search" onClick={() => setQuery("")} aria-label="Clear search">✕</button>}
              </div>

              <div className="search-controls-compact">
                <select id="sort" className="select-compact" value={sort} onChange={(e) => setSort(e.target.value as any)}>
                  <option value="relevance">Sort by relevance</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                </select>
              </div>
            </div>
          </div>

          <div className="filters-inline" role="region" aria-label="Inline filters">
            <div className="chips-inline" role="list">
              {CATEGORIES.map((c) => (
                <button key={c} className={`chip-inline ${c === category ? "active" : ""}`} onClick={() => setCategory(c)} aria-pressed={c === category}>{c}</button>
              ))}
            </div>

            <div className="price-inline" aria-hidden={false}>
              <div className="price-input-wrap">
                <input className="input-sm" type="number" placeholder={minAvailable ? String(minAvailable) : ""} value={minPrice as any} onChange={(e) => setMinPrice(e.target.value === "" ? "" : Number(e.target.value))} aria-label="Minimum price (Lekë)" />
                <span className="input-currency">Lekë</span>
              </div>

              <span className="dash">—</span>

              <div className="price-input-wrap">
                <input className="input-sm" type="number" placeholder={maxAvailable ? String(maxAvailable) : ""} value={maxPrice as any} onChange={(e) => setMaxPrice(e.target.value === "" ? "" : Number(e.target.value))} aria-label="Maximum price (Lekë)" />
                <span className="input-currency">Lekë</span>
              </div>

              <button className="apply-inline" onClick={() => { }}>Apply</button>
              <button className="clear-inline" onClick={clearAll}>Clear</button>
            </div>
          </div>

          <section className="products" aria-live="polite">
            <div className="results-bar">
              <div className="count">{results.length} product{results.length !== 1 ? "s" : ""}</div>
              <div className="applied">
                {query && (<span className="pill">Query: “{query}” <button onClick={() => setQuery("")}>✕</button></span>)}
                {category !== "All" && (<span className="pill">Category: {category} <button onClick={() => setCategory("All")}>✕</button></span>)}
                {(minPrice !== "" || maxPrice !== "") && (<span className="pill">Price filter active <button onClick={() => { setMinPrice(""); setMaxPrice(""); }}>✕</button></span>)}
              </div>
            </div>

            <div className="grid">
              {results.length === 0 && (<div className="empty"><strong>No products found.</strong><div className="muted">Add some via Postman or check backend.</div></div>)}

              {results.map((p) => (
                <article key={p.id} className="card-modern" aria-labelledby={`title-${p.id}`}>
                  <div className="card-media-modern" style={{ backgroundImage: `url(${p.image ?? "/assets/placeholder.png"})` }}>
                    <div className="price-badge">{deterministicFormat(p.priceLek ?? null)}</div>
                    {p.tags?.[0] && <div className="tag-pill">{p.tags[0]}</div>}
                  </div>

                  <div className="card-body-modern">
                    <div className="meta">
                      <h4 id={`title-${p.id}`} className="product-title">{p.title}</h4>
                      <div className="product-sub">{p.subtitle}</div>
                    </div>

                    <div className="card-footer-modern">
                      <div className="left">{p.monthly && <div className="monthly">{p.monthly}</div>}</div>

                      <div className="right">
                        <button className="btn-outline" onClick={() => setPreview(p)} aria-label={`View details ${p.title}`}>View details</button>
                        <button className="btn-primary" onClick={() => handleAddToCart(p.id)} disabled={!!adding[p.id]}>
                          {adding[p.id] ? "Adding…" : "Add to cart"}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {preview && (
            <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
              <div className="modal-panel" role="document">
                <button ref={closeBtnRef} className="modal-close" aria-label="Close preview" onClick={() => setPreview(null)}>✕</button>

                <div className="modal-grid">
                  <div className="modal-media" style={{ backgroundImage: `url(${preview.image ?? "/assets/placeholder.png"})` }} />
                  <div className="modal-body">
                    <h2 id="modal-title" className="product-title">{preview.title}</h2>
                    <div className="product-sub muted">{preview.subtitle}</div>
                    <div className="modal-price">{deterministicFormat(preview.priceLek ?? null)}</div>
                    <p className="modal-spec">{preview.spec ?? "High-quality device with great features."}</p>

                    <ul className="modal-specs" aria-hidden>
                      <li>Official warranty</li>
                      <li>Free delivery</li>
                      <li>14-day returns</li>
                    </ul>

                    <div className="modal-actions">
                      <button
                        className="btn-primary"
                        onClick={() => {
                          window.dispatchEvent(new CustomEvent("cart:add", {
                            detail: { id: preview.id, title: preview.title, priceLek: preview.priceLek, image: preview.image, quantity: 1 }
                          }));
                          setPreview(null);
                          pushToast("Added to cart", "success");
                        }}
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />

      <div aria-live="polite" style={{ position: "fixed", right: 20, bottom: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-end" }}>
        {toasts.map((t) => (
          <div key={t.id} style={{
            minWidth: 200, maxWidth: 360, padding: "10px 14px",
            borderRadius: 10, color: "#fff", boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
            background: t.type === "success" ? "linear-gradient(90deg,#27ae60,#1f8a44)" : t.type === "error" ? "linear-gradient(90deg,#d64545,#b53333)" : "#333",
            fontWeight: 600
          }}>
            {t.text}
          </div>
        ))}
      </div>
    </>
  );
}
