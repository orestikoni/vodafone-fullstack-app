"use client";

import { FormEvent, ChangeEvent, useMemo, useState } from "react";
import "./Activate.css";

interface ActivateModalProps {
  packTitle: string;
  isOpen: boolean;
  onClose: () => void;
  onActivate: (formData: { name: string; surname: string; email: string; phone: string }) => void;
  isSubmitting?: boolean;
}

export default function ActivateModal({
  packTitle,
  isOpen,
  onClose,
  onActivate,
  isSubmitting = false,
}: ActivateModalProps) {
  const [form, setForm] = useState({ name: "", surname: "", email: "", phone: "" });

  const uid = useMemo(() => String(Math.random()).slice(2, 10), []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const key = (e.target as HTMLInputElement).dataset.key || (e.target as HTMLInputElement).name;
    setForm((f) => ({ ...f, [key]: (e.target as HTMLInputElement).value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onActivate(form);
    // DO NOT call onClose() here — page will close modal after success
  };

  if (!isOpen) return null;

  return (
    <div className="activate-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="activate-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Close">✖</button>

        <header className="activate-header">
          <div className="activate-badge">Activate</div>
          <h2 className="activate-title">{packTitle}</h2>
          <p className="activate-sub">Complete the form below to activate this pack.</p>
        </header>

        <form className="activate-form" onSubmit={handleSubmit} autoComplete="off" spellCheck={false}>
          <input name={`fake_user_${uid}`} autoComplete="username" style={{ display: "none" }} readOnly />
          <input name={`fake_pass_${uid}`} type="password" autoComplete="new-password" style={{ display: "none" }} readOnly />

          <label className="field">
            <span className="field-label">First name</span>
            <input
              name={`name_${uid}`}
              data-key="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="e.g. John"
              autoComplete="given-name"
              className="field-input"
            />
          </label>

          <label className="field">
            <span className="field-label">Last name</span>
            <input
              name={`surname_${uid}`}
              data-key="surname"
              value={form.surname}
              onChange={handleChange}
              required
              placeholder="e.g. Doe"
              autoComplete="family-name"
              className="field-input"
            />
          </label>

          <label className="field">
            <span className="field-label">Email</span>
            <input
              name={`email_${uid}`}
              data-key="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              autoComplete="email"
              className="field-input"
            />
          </label>

          <label className="field">
            <span className="field-label">Phone</span>
            <input
              name={`phone_${uid}`}
              data-key="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="+35569xxxxxxx"
              autoComplete="tel"
              pattern="^\+35569\d{7}$"
              title="Must start with +35569 and have 7 more digits"
              className="field-input"
            />
          </label>

          <div className="form-actions">
            <button type="submit" className="activate-submit" disabled={isSubmitting}>
              {isSubmitting ? "Activating…" : "Confirm & Activate"}
            </button>
            <button type="button" onClick={onClose} className="activate-cancel" disabled={isSubmitting}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

