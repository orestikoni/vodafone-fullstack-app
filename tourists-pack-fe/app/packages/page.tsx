"use client";

import "../styles.css";
import "./packages.css";

import { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ActivateModal from "../../components/Activate";

type Pack = {
  id: number;
  title: string;
  price: number | string;
  validityDays?: number;
  features?: string[];
};

type ActivationResp = {
  id: number;
  packId: number;
  status: string;
  createdAt: string;
};

export default function PackagesPage() {
  const [packs, setPacks] = useState<Pack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [openPack, setOpenPack] = useState<Pack | null>(null);
  const [submittingPackId, setSubmittingPackId] = useState<number | null>(null);
  const [activations, setActivations] = useState<Record<number, number>>({});
  const [toasts, setToasts] = useState<
    { id: number; type: "success" | "error" | "info"; text: string }[]
  >([]);

  useEffect(() => {
    const fetchPacks = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/packs");
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`HTTP ${res.status}: ${text}`);
        }
        const data = await res.json();
        setPacks(data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch");
      } finally {
        setLoading(false);
      }
    };
    fetchPacks();
  }, []);

  useEffect(() => {
    const stored: Record<number, number> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;
      if (key.startsWith("activation_")) {
        const pid = Number(key.replace("activation_", ""));
        const val = Number(localStorage.getItem(key));
        if (!isNaN(pid) && !isNaN(val)) {
          stored[pid] = val;
        }
      }
    }
    setActivations(stored);
  }, []);

  const pushToast = (text: string, type: "success" | "error" | "info" = "info", ttl = 4000) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((t) => [...t, { id, text, type }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, ttl);
  };

  const handleActivate = async (formData: { name: string; surname: string; email: string; phone: string }) => {
    if (!openPack) return;
    const pid = openPack.id;
    setSubmittingPackId(pid);
    try {
      const res = await fetch(`http://localhost:8080/api/packs/${pid}/activate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.status === 409) {
        const body = await res.json().catch(() => null);
        const msg = body?.message || "This phone/email already has an active package.";
        pushToast(msg, "error");
        return;
      }

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message || `Activation failed (${res.status})`);
      }

      const result: ActivationResp = await res.json();
      localStorage.setItem(`activation_${pid}`, String(result.id));
      setActivations((s) => ({ ...s, [pid as number]: result.id }));

      pushToast(`Activation successful (id ${result.id})`, "success");
      setOpenPack(null);
    } catch (e: any) {
      pushToast(String(e?.message || e), "error");
    } finally {
      setSubmittingPackId(null);
    }
  };

  const handleDeactivate = async (packId: number) => {
    const activationId = activations[packId];
    if (!activationId) return pushToast("No activation found for this package", "error");

    if (!confirm("Are you sure you want to deactivate this package?")) return;

    try {
      const res = await fetch(`http://localhost:8080/api/activations/${activationId}/deactivate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message || `Deactivate failed (${res.status})`);
      }

      const result: ActivationResp = await res.json();
      localStorage.removeItem(`activation_${packId}`);
      setActivations((s) => {
        const copy = { ...s };
        delete copy[packId];
        return copy;
      });

      pushToast(`Deactivated (id ${result.id})`, "success");
    } catch (e: any) {
      pushToast(String(e?.message || e), "error");
    }
  };

  if (loading) {
    return (
      <div className="page">
        <Header />
        <main className="main packages-page">
          <p>Loading packages...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <Header />
        <main className="main packages-page">
          <p className="error">Error: {error}</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page">
      <Header />
      <main className="main packages-page">
        <h1 className="row-title">Mobile Packages</h1>

        <section className="pack-row">
          <div className="cards-container">
            {packs.map((p) => (
              <div key={p.id} className="pack-card">
                <div>
                  <h3>{p.title}</h3>
                  <p className="pack-price">{typeof p.price === "number" ? `${p.price} L` : p.price}</p>
                  <p className="pack-duration">{p.validityDays ? `${p.validityDays} days` : ""}</p>

                  <hr className="pack-divider" />

                  <ul className="pack-features">
                    {(p.features || []).map((f, j) => (
                      <li key={j}>{f}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: "flex", justifyContent: "center" }}>
                  {!activations[p.id] ? (
                    <button
                      onClick={() => setOpenPack(p)}
                      disabled={submittingPackId === p.id}
                      style={{ opacity: submittingPackId === p.id ? 0.7 : 1, minWidth: 150 }}
                    >
                      {submittingPackId === p.id ? "Activating…" : "Activate"}
                    </button>
                  ) : (
                    <button style={{ background: "#666", minWidth: 150 }} onClick={() => handleDeactivate(p.id)}>
                      Deactivate
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <ActivateModal
          isOpen={!!openPack}
          packTitle={openPack?.title || ""}
          onClose={() => setOpenPack(null)}
          onActivate={handleActivate}
          isSubmitting={submittingPackId === openPack?.id}
        />
      </main>

      <Footer />

      <div
        aria-live="polite"
        style={{
          position: "fixed",
          right: 20,
          bottom: 20,
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          alignItems: "flex-end",
        }}
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            style={{
              minWidth: 260,
              maxWidth: 360,
              padding: "10px 14px",
              borderRadius: 10,
              color: "#fff",
              boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
              background:
                t.type === "success" ? "linear-gradient(90deg,#27ae60,#1f8a44)" : t.type === "error" ? "linear-gradient(90deg,#d64545,#b53333)" : "#333",
              fontWeight: 600,
            }}
          >
            {t.text}
          </div>
        ))}
      </div>
    </div>
  );
}
