// tourists-pack/components/ApplyModal.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import "./ApplyModal.css";

type JobLite = {
  id: string;
  title: string;
  dept?: string;
  location?: string;
  image?: string;
};

export default function ApplyModal({
  isOpen,
  onClose,
  job,
}: {
  isOpen: boolean;
  onClose: () => void;
  job: JobLite | null;
}) {
  // Form fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  // CV file
  const [cvFile, setCvFile] = useState<File | null>(null);

  // UI state
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Refs for accessibility + focus management
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const cvInputRef = useRef<HTMLInputElement | null>(null);
  const prevFocus = useRef<Element | null>(null);

  // Reset + focus management when opening/closing
  useEffect(() => {
    if (isOpen) {
      prevFocus.current = document.activeElement;
      document.documentElement.style.overflow = "hidden";
      setTimeout(() => firstInputRef.current?.focus(), 50);
    } else {
      document.documentElement.style.overflow = "";
      // clear form when closed
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setCvFile(null);
      setStatus(null);
      setSubmitting(false);
      try {
        (prevFocus.current as HTMLElement | null)?.focus?.();
      } catch {}
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  // Escape to close
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const fmtBytes = (n: number) => {
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
    return `${Math.round((n / (1024 * 1024)) * 10) / 10} MB`;
  };

  const validate = () => {
    if (!firstName.trim()) return "Please enter your name.";
    if (!lastName.trim()) return "Please enter your surname.";
    if (!email.trim()) return "Please enter your email.";
    if (!/^\S+@\S+\.\S+$/.test(email)) return "Please enter a valid email address.";
    if (cvFile) {
      const allowed = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowed.includes(cvFile.type)) return "CV must be PDF, DOC or DOCX.";
      if (cvFile.size > 5 * 1024 * 1024) return "CV must be smaller than 5 MB.";
    }
    return null;
  };

  function handleDropCv(e: React.DragEvent) {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0] ?? null;
    if (f) setCvFile(f);
    setStatus(null);
  }

  // When the user clicks "Send application" we validate and then show success message.
  // No backend call — local only per your request.
  const submit = (ev?: React.FormEvent) => {
    ev?.preventDefault();
    setStatus(null);

    const err = validate();
    if (err) {
      setStatus({ ok: false, text: err });
      return;
    }

    setSubmitting(true);

    // Simulate a brief delay for UX, then show success and close
    setTimeout(() => {
      setSubmitting(false);
      setStatus({ ok: true, text: "Application sent successfully!" });

      // Optionally clear the form (we already clear on close)
      // Auto-close after a short delay so user sees the message
      setTimeout(() => {
        onClose();
      }, 900);
    }, 700);
  };

  if (!isOpen || !job) return null;

  return (
    <div
      ref={overlayRef}
      className="apply-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-title"
      onMouseDown={(e) => {
        // close when clicking backdrop
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <div className="apply-panel" role="document" aria-describedby="apply-desc">
        <header className="apply-header">
          <div>
            <h3 id="apply-title" className="job-title">{job.title}</h3>
            <div className="job-sub">{job.dept} • {job.location}</div>
          </div>

          <div className="header-actions">
            <button
              ref={closeBtnRef}
              className="tiny-close"
              aria-label="Close"
              onClick={onClose}
            >
              ✕
            </button>
          </div>
        </header>

        <div className="apply-body" id="apply-desc">
          {/* LEFT: Form */}
          <form className="form-left" onSubmit={submit} autoComplete="off" noValidate>
            <label className="label">Name</label>
            <div className="input-wrapper">
              <input
                ref={firstInputRef}
                name="firstName"
                placeholder="Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                autoComplete="off"
              />
            </div>

            <label className="label">Surname</label>
            <div className="input-wrapper">
              <input
                name="lastName"
                placeholder="Surname"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                autoComplete="off"
              />
            </div>

            <label className="label">Email Address</label>
            <div className="input-wrapper">
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="off"
              />
            </div>

            <label className="label">Phone</label>
            <div className="input-wrapper">
              <input
                name="phone"
                placeholder="+355 ..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="off"
              />
            </div>

            <label className="label">Message</label>
            <div className="input-wrapper textarea-wrapper">
              <textarea
                name="message"
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <label className="label">Attach CV</label>
            <div
              className="cv-drop"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDropCv}
              onClick={() => cvInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && cvInputRef.current?.click()}
              aria-label="Upload CV (PDF/DOC/DOCX)"
            >
              <div style={{ minWidth: 0 }}>
                <div className="cv-name">{cvFile ? cvFile.name : "No CV selected"}</div>
                <div className="cv-sub">{cvFile ? fmtBytes(cvFile.size) : "PDF / DOC up to 5MB"}</div>
              </div>

              <div>
                <button
                  type="button"
                  className="choose-btn"
                  onClick={(ev) => {
                    ev.stopPropagation();
                    cvInputRef.current?.click();
                  }}
                >
                  Choose
                </button>
              </div>

              <input
                ref={cvInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                style={{ display: "none" }}
                onChange={(e) => setCvFile(e.target.files ? e.target.files[0] : null)}
              />
            </div>

            {/* sticky bottom actions inside scroller so they remain accessible */}
            <div className="bottom-actions">
              <button type="submit" className="primary-btn" disabled={submitting}>
                {submitting ? "Sending…" : "Send application"}
              </button>
              <button type="button" className="secondary-btn" onClick={onClose}>Cancel</button>
            </div>

            {status && (
              <div className={`status ${status.ok ? "status-ok" : "status-err"}`} role="status" aria-live="polite">
                {status.text}
              </div>
            )}
          </form>

          {/* RIGHT: preview-right kept hidden by CSS to avoid changing DOM/hook order */}
          <aside className="preview-right" aria-hidden>
            <div className="job-preview">
              {job.image ? (
                // keep using plain img so CSS object-fit works
                <img src={job.image} alt={`${job.title} preview`} />
              ) : (
                <div style={{ padding: 22, color: "#666" }}>No image for this role</div>
              )}
              <div style={{ marginTop: 10 }}>
                <div style={{ fontWeight: 600 }}>{job.title}</div>
                <div style={{ color: "var(--muted)", marginTop: 6 }}>{job.dept} • {job.location}</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
