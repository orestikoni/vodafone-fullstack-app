"use client";

import Image from "next/image";
import img from "./../public/assets/logo.webp";
import searchIcon from "./../public/search.svg";
import cartIcon from "./../public/shopping-cart.svg";
import { useEffect, useRef, useState } from "react";
import AddToCart from "./AddToCart";
import { useRouter } from "next/navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);


  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();

  const menuItems = [
    { name: "Mobile", href: "/mobile" },
    { name: "Fits & TV", href: "/fits-tv" },
    { name: "eShop", href: "/eshop" },
    { name: "Tourist Pack", href: "/tourist-pack" },
    { name: "Support", href: "/support" },
  ];

  useEffect(() => {
    const close = () => setMobileMenuOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [searchOpen]);

  function submitSearch(e?: React.FormEvent) {
    e?.preventDefault?.();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setSearchQuery("");
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    }
  }

  return (
    <>
      <header className="header">
        <div className="header-content">
          {/* LEFT: Logo */}
          <div className="header-left">
            <a className="logo" href="/" aria-label="Home">
              <Image
                src={img}
                alt="vodafone logo"
                width={50}
                height={50}
                style={{ objectFit: "contain", verticalAlign: "middle" }}
              />
            </a>
          </div>

          {/* CENTER: Main nav */}
          <nav className="nav" aria-label="Main navigation">
            {menuItems.map((item) => (
              <a key={item.name} href={item.href} className="nav-link">
                {item.name}
              </a>
            ))}
          </nav>

          
          <div className="header-right">
            {/* SEARCH */}
            <button
              className="header-button"
              aria-label="Search"
              onClick={() => setSearchOpen((s) => !s)}
            >
              <Image src={searchIcon} alt="Search" width={22} height={22} />
            </button>

            {/* CART */}
            <button
              className="header-button cart-toggle"
              aria-label="Open cart"
              onClick={() => setCartOpen(true)}
            >
              <Image src={cartIcon} alt="Cart" width={24} height={24} />
            </button>

            {/* MOBILE MENU */}
            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenuOpen((s) => !s)}
              aria-label="Toggle mobile menu"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <nav className={`mobile-nav ${mobileMenuOpen ? "open" : ""}`} aria-label="Mobile">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </nav>
      </header>

      {/* Drop-down search bar */}
      <div className={`header-search-row ${searchOpen ? "open" : ""}`} aria-hidden={!searchOpen}>
        <form className="header-search-form" onSubmit={submitSearch}>
          <div className="search-left">
            <Image src={searchIcon} alt="" width={20} height={20} />
            <input
              ref={inputRef}
              className="search-input"
              placeholder="Search plans, help topics or packages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search site"
            />
          </div>
          <div className="search-actions">
            <button type="submit" className="btn primary">
              Search
            </button>
            <button
              type="button"
              className="btn outline"
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
            >
              Close
            </button>
          </div>
        </form>
      </div>

      {/* Cart Drawer */}
      <AddToCart open={cartOpen} onClose={() => setCartOpen(false)} />

      <style jsx>{`
        .header-search-row {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 18px;
          height: 0;
          overflow: hidden;
          transition: height 220ms ease, opacity 180ms ease, transform 200ms ease;
          opacity: 0;
          transform: translateY(-6px);
        }
        .header-search-row.open {
          height: auto;
          padding: 12px 18px 18px 18px;
          opacity: 1;
          transform: translateY(0);
        }
        .header-search-form {
          display: flex;
          gap: 12px;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }
        .search-left {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1 1 auto;
          min-width: 0;
        }
        .search-input {
          flex: 1 1 auto;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid rgba(15, 23, 36, 0.08);
          box-shadow: 0 8px 20px rgba(2, 6, 23, 0.06);
          outline: none;
          font-size: 0.95rem;
        }
        .search-input:focus {
          border-color: #e00000;
        }
        .search-actions {
          display: flex;
          gap: 8px;
          flex: 0 0 auto;
        }
        .btn {
          padding: 9px 12px;
          border-radius: 10px;
          font-weight: 700;
          cursor: pointer;
          border: none;
        }
        .btn.primary {
          background: #e00000;
          color: #fff;
        }
        .btn.outline {
          background: transparent;
          border: 1px solid rgba(15, 23, 36, 0.06);
        }
        @media (max-width: 880px) {
          .header-search-form {
            flex-direction: column;
            align-items: stretch;
            gap: 10px;
          }
          .search-actions {
            justify-content: flex-end;
          }
        }
      `}</style>
    </>
  );
}
