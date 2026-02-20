import "../styles.css";
import "./email.css";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function EmailPage() {
  return (
    <div className="page">
      <Header />

      <main className="main email-page">
        <h1 className="email-title">Contact Us via Email</h1>
        <p className="email-text">
          If you have any questions or need support, feel free to reach out via email.
        </p>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=info.al@vodafone.com"
          target="_blank"
          rel="noopener noreferrer"
          className="email-button"
        >
          Email us
        </a>
      </main>

      <Footer />
    </div>
  );
}
