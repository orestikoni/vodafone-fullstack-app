'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

import "../styles.css";
import "./faq.css";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function FAQPage() {
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How can I activate a Vodafone tourist pack?",
      answer:
        "You can activate a tourist pack via the Vodafone app, website, or at any Vodafone store in Albania. Activation is instant after payment.",
    },
    {
      question: "How do I check my balance?",
      answer:
        "Dial *123# or use the Vodafone app to check your data, minutes, and credit balance at any time.",
    },
    {
      question: "Can I transfer credit to another Vodafone number?",
      answer:
        "Yes, use the Vodafone app or dial *144*recipient_number*amount# to send credit instantly.",
    },
    {
      question: "What roaming options does Vodafone offer?",
      answer:
        "Vodafone offers Roam Like At Home and special roaming packs for popular destinations. You can activate these via the app or by dialing *123#.",
    },
    {
      question: "How can I contact Vodafone customer service?",
      answer:
        "You can call 140 from a Vodafone number, or visit a Vodafone store. Support is also available through live chat in the Vodafone app.",
    },
    {
      question: "How do I top up my Vodafone account?",
      answer:
        "You can top up using a recharge voucher, the Vodafone app, online banking, or by visiting a Vodafone retailer.",
    },
    {
      question: "Can I manage multiple Vodafone numbers under one account?",
      answer:
        "Yes, you can manage multiple numbers through the Vodafone app by linking them under your primary account for easy monitoring and top-ups.",
    },
  ];

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      <Header />
      <main className="faq-container">
        <h1 className="faq-title">Frequently Asked Questions</h1>
        <div className="faq-box">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <div
                className="faq-question"
                onClick={() => toggle(index)}
              >
                <span>{faq.question}</span>
                <span className="faq-arrow">
                  {openIndex === index ? "▲" : "▼"}
                </span>
              </div>
              {openIndex === index && (
                <p className="faq-answer">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
        <button onClick={() => router.back()} className="faq-back-button">
          ← Back
        </button>
      </main>
      <Footer />
    </div>
  );
}
