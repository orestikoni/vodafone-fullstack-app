import "../styles.css";
import "./whatsapp.css";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function WhatsAppPage() {
  return (
    <div className="page">
      <Header />

      <main className="main whatsapp-page">
        <h1 className="whatsapp-title">Contact Us via WhatsApp</h1>
        <p className="whatsapp-text">
          You can reach Vodafone Albania customer support directly via WhatsApp.<br />
          Chat on WhatsApp with +355 69 900 0140
        </p>

        <a
          href="https://wa.me/355682050000" 
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-button"
        >
          Contact Us
        </a>

      </main>

      <Footer />
    </div>
  );
}
