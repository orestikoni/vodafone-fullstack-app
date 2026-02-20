"use client";

import "../styles.css";
import "./contact.css";

import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    if (!name || !email || !subject || !message) {
      setStatus("❌ Please fill out all fields.");
    } else {
      setStatus("✅ Message submitted successfully.");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus(""), 3000);
    }
  };

  return (
    <div className="contact-page">
      <Header />
      <main className="contact-container">
        <div className="contact-card">
          <h1>Contact Us</h1>

          <form onSubmit={handleSubmit}>
            <label>Full Name:</label>
            <div className="input-wrapper">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <label>Email Address:</label>
            <div className="input-wrapper">
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <label>Subject:</label>
            <div className="input-wrapper">
              <input
                type="text"
                name="subject"
                placeholder="Subject of your message"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <label>Message:</label>
            <textarea
              name="message"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
            />
            {status && (
              <div
              className={`status-banner ${status.includes("✅") ? "success" : "error"}`}
              >
                {status.replace("✅ ", "").replace("❌ ", "")}
                </div>
            )}


            <button type="submit" className="submit-button">
              Submit
            </button>
          </form>

          {/* Social media section below the form */}
          <div className="contact-social">
            <p>Connect with us:</p>
            <div className="social-icons">
              <a href="https://www.facebook.com" target="_blank">
                <img src="/facebook.svg" alt="Facebook" />
              </a>
              <a href="https://www.instagram.com" target="_blank">
                <img src="/instagram.svg" alt="Instagram" />
              </a>
              <a href="https://x.com" target="_blank">
                <img src="/x.svg" alt="X" />
              </a>
              <a href="https://www.youtube.com" target="_blank">
                <img src="/youtube.svg" alt="YouTube" />
              </a>
              <a href="/whatsapp">
                <img src="/whatsapp.svg" alt="WhatsApp" />
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
