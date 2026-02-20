"use client";

import "../styles.css";
import "./roaming.css";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ActivateModal from "../../components/Activate";

const roamingPacks = [
  {
    title: "Roaming Mini",
    subtitle: "Quick data access abroad",
    price: "700 L",
    duration: "3 days",
    features: ["1GB Data", "Available in: Italy, Greece, Kosovo"],
  },
  {
    title: "Roaming Standard",
    subtitle: "Good for a week",
    price: "1200 L",
    duration: "7 days",
    features: ["3GB Data", "Available in: EU Zone, Turkey, UK"],
  },
  {
    title: "Roaming Plus",
    subtitle: "Extended travel coverage",
    price: "1800 L",
    duration: "14 days",
    features: ["7GB Data", "Available in: EU, Balkans, Switzerland"],
  },
  {
    title: "Roaming Premium",
    subtitle: "For frequent travelers",
    price: "2500 L",
    duration: "21 days",
    features: ["15GB Data", "Available in: EU, USA, Canada"],
  },
  {
    title: "Roaming Global",
    subtitle: "Ultimate worldwide access",
    price: "3500 L",
    duration: "30 days",
    features: ["30GB Data", "Available in: EU, USA, Canada, Australia, UAE"],
  },
];

export default function RoamingPage() {
  const router = useRouter();
  const [openPack, setOpenPack] = useState<typeof roamingPacks[0] | null>(null);

  const handleActivate = (formData: {
    name: string;
    surname: string;
    email: string;
    phone: string;
  }) => {
    console.log(`Activating ${openPack?.title}`, formData);
  };

  return (
    <div className="page">
      <Header />
      <main className="main roaming-container">
        <h1 className="roaming-title">Roaming Internet Packages</h1>

        <div className="roaming-grid">
          {roamingPacks.map((pack, idx) => (
            <div key={idx} className="roaming-card">
              <h3 className="card-title">{pack.title}</h3>
              <p className="card-subtitle">{pack.subtitle}</p>
              <div className="card-price">{pack.price}</div>
              <div className="card-duration">{pack.duration}</div>
              <hr className="card-divider" />
              <ul className="card-features">
                {pack.features.map((f, i) => (
                  <li key={i}>
                    <span className="feature-check">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className="card-activate"
                onClick={() => setOpenPack(pack)}
              >
                Activate
              </button>
            </div>
          ))}
        </div>

        <ActivateModal
          isOpen={!!openPack}
          packTitle={openPack?.title || ""}
          onClose={() => setOpenPack(null)}
          onActivate={handleActivate}
        />
      </main>
      <Footer />
    </div>
  );
}
