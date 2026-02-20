import "../styles.css";
import "./phone.css";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function PhonePage() {
  return (
    <div className="page">
      <Header />

      <main className="main phone-page">
        <h1 className="phone-title">Call Vodafone Albania</h1>
        <p className="phone-text">
          Need urgent help or prefer to talk directly? Click the button below to call our support team.
        </p>

        <a href="tel:+355682050000" className="phone-button">
          Call Us
        </a>
      </main>

      <Footer />
    </div>
  );
}
