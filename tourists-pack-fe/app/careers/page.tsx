"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ApplyModal from "../../components/ApplyModal";
import "./careers.css";

type Job = {
  id: string;
  title: string;
  dept: string;
  location: string;
  type: string;
  intro: string;
  responsibilities: string[];
  requirements: string[];
  salary?: string;
  image?: string;
};

export default function CareersPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [loc, setLoc] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [applyJob, setApplyJob] = useState<Job | null>(null);

  // detail overlay state
  const [detailJob, setDetailJob] = useState<Job | null>(null);
  const detailOverlayRef = useRef<HTMLDivElement | null>(null);
  const closeDetailBtnRef = useRef<HTMLButtonElement | null>(null);

  // Load jobs from backend
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("http://localhost:8080/api/jobs");
        if (!res.ok) {
          console.warn("Jobs fetch failed, backend might be down:", res.status);
          return;
        }
        const data = await res.json();
        if (!mounted) return;
        // Normalise: ensure arrays exist
        const jobs: Job[] = (data || []).map((d: any) => ({
          id: String(d.id),
          title: d.title,
          dept: d.dept,
          location: d.location,
          type: d.type,
          intro: d.intro,
          responsibilities: Array.isArray(d.responsibilities) ? d.responsibilities : [],
          requirements: Array.isArray(d.requirements) ? d.requirements : [],
          salary: d.salary,
          image: d.image,
        }));
        setJobs(jobs);
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const departments = useMemo(() => ["All", ...Array.from(new Set(jobs.map((j) => j.dept).filter(Boolean)))], [jobs]);
  const locations = useMemo(() => ["All", ...Array.from(new Set(jobs.map((j) => j.location).filter(Boolean)))], [jobs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((j) => {
      const matchesQuery =
        !q ||
        j.title.toLowerCase().includes(q) ||
        (j.intro ?? "").toLowerCase().includes(q) ||
        (j.responsibilities || []).join(" ").toLowerCase().includes(q) ||
        (j.requirements || []).join(" ").toLowerCase().includes(q);
      const matchesDept = dept === "All" || j.dept === dept;
      const matchesLoc = loc === "All" || j.location === loc;
      return matchesQuery && matchesDept && matchesLoc;
    });
  }, [jobs, query, dept, loc]);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  // open details overlay
  function openDetails(job: Job) {
    setDetailJob(job);
    setTimeout(() => closeDetailBtnRef.current?.focus(), 50);
  }

  function closeDetails() {
    setDetailJob(null);
  }

  // Escape closes overlay
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (detailJob) closeDetails();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detailJob]);

  // strict focus trap inside overlay (Tab / Shift+Tab loop)
  useEffect(() => {
    if (!detailJob) return;

    const overlay = detailOverlayRef.current;
    if (!overlay) return;

    const selector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const nodes = Array.from(overlay.querySelectorAll<HTMLElement>(selector)).filter(
      (el) => !el.hasAttribute("disabled")
    );
    if (nodes.length) nodes[0].focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Tab") return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    overlay.addEventListener("keydown", onKeyDown);

    return () => overlay.removeEventListener("keydown", onKeyDown);
  }, [detailJob]);

  return (
    <div className="page careers-page-root">
      <Header />

      {/* Full-width hero image */}
      <div className="careers-hero-banner" role="img" aria-label="Careers hero" />

      <main className="main careers-main">
        {/* filter bar */}
        <div className="filter-bar">
          <div className="filter-inner">
            <div className="search-wrap" role="search">
              <svg className="search-ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                <path fill="currentColor" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z" />
              </svg>
              <input
                className="search-input"
                placeholder="Search roles, skills or responsibilities..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search jobs"
              />
            </div>

            <div className="filters-compact" role="toolbar" aria-label="Filters">
              <label className="pill">
                <span className="pill-label">Dept</span>
                <select value={dept} onChange={(e) => setDept(e.target.value)} aria-label="Filter by department">
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>

              <label className="pill">
                <span className="pill-label">Location</span>
                <select value={loc} onChange={(e) => setLoc(e.target.value)} aria-label="Filter by location">
                  {locations.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>

              <button
                className="pill clear"
                onClick={() => {
                  setQuery("");
                  setDept("All");
                  setLoc("All");
                }}
                aria-label="Clear filters"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* openings */}
        <section id="openings" className="careers-openings" aria-labelledby="openings-heading">
          <div className="openings-intro">
            <h2 id="openings-heading" className="openings-title">
              Open positions
            </h2>
            <div className="openings-meta">
              <span className="muted">
                {filtered.length} open role{filtered.length !== 1 ? "s" : ""}
              </span>
            </div>
          </div>

          <div className="jobs-grid" aria-live="polite">
            {filtered.map((job, i) => (
              <article
                key={job.id}
                className={`job-card ${openIndex === i ? "open" : ""}`}
                aria-expanded={openIndex === i}
              >
                <div className="job-card-head">
                  <div
                    className="job-thumb"
                    style={{
                      backgroundImage: job.image ? `url(${job.image})` : undefined,
                    }}
                    aria-hidden
                  >
                    {!job.image && <span className="thumb-placeholder">Image</span>}
                  </div>

                  <div className="job-main">
                    <div className="job-meta-row">
                      <span className="job-dept">{job.dept}</span>
                      <span className="job-type">{job.type}</span>
                      <span className="job-loc">{job.location}</span>
                    </div>

                    <h3 className="job-title">{job.title}</h3>
                    <div className="job-sub">{job.intro}</div>
                  </div>

                  <div className="job-actions">
                    <button className="apply-btn" onClick={() => setApplyJob(job)} aria-label={`Apply ${job.title}`}>
                      Apply
                    </button>

                    <button className="details-btn" onClick={() => openDetails(job)} aria-label={`Open details for ${job.title}`}>
                      Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* DETAILS OVERLAY (modal) */}
      {detailJob && (
        <div
          className="detail-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-title"
          ref={detailOverlayRef}
          onClick={(e) => {
            if (e.target === detailOverlayRef.current) closeDetails();
          }}
        >
          <div className="detail-panel detail-panel--open" tabIndex={-1}>
            <div className="detail-panel-inner">
              <div
                className="detail-media"
                aria-hidden
                style={{ backgroundImage: detailJob.image ? `url(${detailJob.image})` : undefined }}
              >
                {!detailJob.image && <div className="detail-media-placeholder">No image</div>}
              </div>

              <div className="detail-body">
                <div className="detail-header">
                  <h3 id="detail-title">{detailJob.title}</h3>
                  <div className="detail-meta">
                    <span className="job-dept">{detailJob.dept}</span>
                    <span className="job-type">{detailJob.type}</span>
                    <span className="job-loc">{detailJob.location}</span>
                    <span className="salary">{detailJob.salary ?? "Competitive"}</span>
                  </div>
                </div>

                <p className="job-intro muted">{detailJob.intro}</p>

                <div className="detail-grid">
                  <div>
                    <h4>Responsibilities</h4>
                    <ul className="details-list">
                      {detailJob.responsibilities.map((r, idx) => (
                        <li key={idx}>
                          <p>{r}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4>Requirements</h4>
                    <ul className="details-list">
                      {detailJob.requirements.map((r, idx) => (
                        <li key={idx}>
                          <p>{r}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="detail-actions">
                  <div className="apply-row">
                    <button ref={closeDetailBtnRef} className="btn-secondary detail-close" onClick={closeDetails}>
                      Close
                    </button>
                  </div>
                  <div className="detail-note muted">You can also submit your CV in person at our stores or attach it in the apply form.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <ApplyModal isOpen={!!applyJob} onClose={() => setApplyJob(null)} job={applyJob} />
      <Footer />
    </div>
  );
}
