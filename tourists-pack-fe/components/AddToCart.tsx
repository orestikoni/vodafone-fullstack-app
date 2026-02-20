"use client";

import { useEffect, useRef, useState } from "react";
import "./AddToCart.css";

type CartItem = {
  productId: string;
  title: string;
  priceLek?: number;
  image?: string;
  qty: number;
  itemId?: number | null;
};

const API = "http://localhost:8080/api";
const SHIPPING = 350;

function dedupe(items: CartItem[]) {
  const map = new Map<string, CartItem>();
  for (const it of items) {
    const existing = map.get(it.productId);
    if (!existing) {
      map.set(it.productId, { ...it });
    } else {
      existing.qty = (existing.qty || 0) + (it.qty || 0);
      if (!existing.itemId && it.itemId) existing.itemId = it.itemId;
    }
  }
  return Array.from(map.values());
}

export default function AddToCart({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const mountedRef = useRef(true);

  // load from localStorage once
  useEffect(() => {
    mountedRef.current = true;
    try {
      const raw = localStorage.getItem("eshop_cart");
      if (raw) setItems(dedupe(JSON.parse(raw)));
    } catch {
      setItems([]);
    }
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // persist locally
  useEffect(() => {
    try {
      localStorage.setItem("eshop_cart", JSON.stringify(items));
    } catch {}
  }, [items]);

  async function ensureCartId(): Promise<string | null> {
    try {
      let cid = localStorage.getItem("cartId");
      if (!cid) {
        const res = await fetch(`${API}/cart`, { method: "POST" });
        if (!res.ok) return null;
        const data = await res.json();
        cid = String(data.id);
        localStorage.setItem("cartId", cid);
      }
      return cid!;
    } catch {
      return null;
    }
  }

  // when drawer opens, fetch backend cart and replace local state (backend is source of truth)
  useEffect(() => {
    if (!open) return;
    let cancel = false;
    (async () => {
      const cid = await ensureCartId();
      if (!cid || cancel) return;
      try {
        const res = await fetch(`${API}/cart/${cid}`);
        if (!res.ok) return;
        const data = await res.json();
        if (cancel || !mountedRef.current) return;
        const mapped = (data.items || []).map((it: any) => ({
          productId: it.productId,
          title: it.title,
          priceLek: it.priceLek,
          qty: it.quantity,
          itemId: it.id,
          image: items.find((x) => x.productId === it.productId)?.image,
        }));
        setItems(dedupe(mapped));
      } catch {
        // ignore if backend unavailable
      }
    })();
    return () => {
      cancel = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // single "cart:add" listener (only registered once)
  useEffect(() => {
    let mounted = true;
    const onAdd = async (ev: any) => {
      const d = ev.detail;
      if (!d || !d.id) return;

      // optimistic local update for snappy UX
      setItems((prev) => {
        const copy = [...prev];
        const idx = copy.findIndex((x) => x.productId === d.id);
        if (idx >= 0) copy[idx].qty += d.quantity ?? 1;
        else copy.push({ productId: d.id, title: d.title ?? "Item", priceLek: d.priceLek, image: d.image, qty: d.quantity ?? 1, itemId: null });
        return dedupe(copy);
      });

      // backend single writer: POST then replace items with backend's response
      const cid = await ensureCartId();
      if (!cid) return;
      try {
        const res = await fetch(`${API}/cart/${cid}/items`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId: d.id, quantity: d.quantity ?? 1 }),
        });
        if (!res.ok) return;
        const cart = await res.json();
        if (!mounted || !mountedRef.current) return;
        const mapped = (cart.items || []).map((it: any) => ({
          productId: it.productId,
          title: it.title,
          priceLek: it.priceLek,
          qty: it.quantity,
          itemId: it.id,
          // prefer any image we already had locally for that product
          image: items.find((x) => x.productId === it.productId)?.image,
        }));
        setItems(dedupe(mapped));
      } catch {
        // ignore backend errors (we keep optimistic local state)
      }
    };

    window.addEventListener("cart:add", onAdd as EventListener);
    return () => {
      mounted = false;
      window.removeEventListener("cart:add", onAdd as EventListener);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // increment / decrement / remove use backend result as truth where possible
  async function inc(productId: string) {
    const cid = await ensureCartId();
    // optimistic
    setItems((prev) => prev.map((it) => (it.productId === productId ? { ...it, qty: it.qty + 1 } : it)));
    if (!cid) return;
    try {
      const res = await fetch(`${API}/cart/${cid}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      if (!res.ok) return;
      const cart = await res.json();
      const mapped = (cart.items || []).map((it: any) => ({
        productId: it.productId,
        title: it.title,
        priceLek: it.priceLek,
        qty: it.quantity,
        itemId: it.id,
        image: items.find((x) => x.productId === it.productId)?.image,
      }));
      setItems(dedupe(mapped));
    } catch {}
  }

  async function dec(productId: string) {
    const current = items.find((i) => i.productId === productId);
    if (!current) return;
    const cid = await ensureCartId();
    // optimistic local
    setItems((prev) => {
      const copy = prev.map((x) => ({ ...x }));
      const i = copy.findIndex((c) => c.productId === productId);
      if (i >= 0) {
        copy[i].qty = Math.max(0, copy[i].qty - 1);
        if (copy[i].qty === 0) copy.splice(i, 1);
      }
      return dedupe(copy);
    });

    if (!cid) return;
    try {
      if (current.itemId != null) {
        if (current.qty - 1 <= 0) {
          const r = await fetch(`${API}/cart/${cid}/items/${current.itemId}`, { method: "DELETE" });
          if (r.ok) {
            const cart = await r.json();
            const mapped = (cart.items || []).map((it: any) => ({
              productId: it.productId,
              title: it.title,
              priceLek: it.priceLek,
              qty: it.quantity,
              itemId: it.id,
              image: items.find((x) => x.productId === it.productId)?.image,
            }));
            setItems(dedupe(mapped));
          }
        } else {
          // replace by deleting then posting new qty (server impl expects this workaround)
          await fetch(`${API}/cart/${cid}/items/${current.itemId}`, { method: "DELETE" });
          const r2 = await fetch(`${API}/cart/${cid}/items`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId, quantity: Math.max(0, current.qty - 1) }),
          });
          if (r2.ok) {
            const cart = await r2.json();
            const mapped = (cart.items || []).map((it: any) => ({
              productId: it.productId,
              title: it.title,
              priceLek: it.priceLek,
              qty: it.quantity,
              itemId: it.id,
              image: items.find((x) => x.productId === it.productId)?.image,
            }));
            setItems(dedupe(mapped));
          }
        }
      } else {
        // no itemId -> just re-post new qty
        if (current.qty - 1 > 0) {
          const r2 = await fetch(`${API}/cart/${cid}/items`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId, quantity: Math.max(0, current.qty - 1) }),
          });
          if (r2.ok) {
            const cart = await r2.json();
            const mapped = (cart.items || []).map((it: any) => ({
              productId: it.productId,
              title: it.title,
              priceLek: it.priceLek,
              qty: it.quantity,
              itemId: it.id,
              image: items.find((x) => x.productId === it.productId)?.image,
            }));
            setItems(dedupe(mapped));
          }
        }
      }
    } catch {}
  }

  async function removeItem(productId: string) {
    const current = items.find((i) => i.productId === productId);
    setItems((prev) => prev.filter((i) => i.productId !== productId));
    const cid = await ensureCartId();
    if (!cid || !current?.itemId) return;
    try {
      const res = await fetch(`${API}/cart/${cid}/items/${current.itemId}`, { method: "DELETE" });
      if (!res.ok) return;
      const cart = await res.json();
      const mapped = (cart.items || []).map((it: any) => ({
        productId: it.productId,
        title: it.title,
        priceLek: it.priceLek,
        qty: it.quantity,
        itemId: it.id,
        image: items.find((x) => x.productId === it.productId)?.image,
      }));
      setItems(dedupe(mapped));
    } catch {}
  }

  const subtotal = items.reduce((s, it) => s + (it.priceLek ?? 0) * it.qty, 0);
  const total = subtotal + (items.length ? SHIPPING : 0);

  return (
    <div
      className={`cart-drawer ${open ? "open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={open ? "false" : "true"} // explicit string to avoid SSR mismatch
    >
      <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button className="cart-close" onClick={onClose} aria-label="Close cart">✖</button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">Your cart is empty</div>
          ) : (
            items.map((it) => (
              <div className="cart-item" key={it.productId}>
                <div className="cart-item-thumb" style={{ backgroundImage: `url(${it.image ?? "/assets/placeholder.png"})` }} />
                <div className="cart-item-main">
                  <div className="cart-item-title">{it.title}</div>
                  <div className="cart-item-price">{it.priceLek ? `${new Intl.NumberFormat("en-US").format(it.priceLek)} Lekë` : "-"}</div>
                </div>

                <div className="cart-item-controls">
                  <div className="qty-controls">
                    <button onClick={() => dec(it.productId)} aria-label="Decrease">−</button>
                    <div className="qty">{it.qty}</div>
                    <button onClick={() => inc(it.productId)} aria-label="Increase">+</button>
                  </div>
                  <button className="remove-btn" onClick={() => removeItem(it.productId)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-summary"><div>Subtotal</div><div>{new Intl.NumberFormat("en-US").format(subtotal)} Lekë</div></div>
          <div className="cart-summary"><div>Shipping</div><div>{items.length ? `${SHIPPING} Lekë` : "—"}</div></div>
          <div className="cart-total"><div>Total</div><div>{new Intl.NumberFormat("en-US").format(total)} Lekë</div></div>

          <div className="cart-actions">
            <button className="btn-outline" onClick={onClose}>Continue shopping</button>
            <button className="btn-primary" onClick={() => alert(`Checkout demo — cart items count: ${items.length}`)}>Checkout</button>
          </div>
        </div>
      </div>

      <div className="cart-overlay" onClick={onClose} />
    </div>
  );
}
