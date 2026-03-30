"use client";

import { useState, useEffect, useRef } from "react";

const SECTIONS = ["home", "about", "services", "contact"];

function useInView(ref, threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function AnimatedNumber({ target, suffix = "", prefix = "", duration = 2000 }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [visible, target, duration]);
  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

const goldAccent = "#C9A96E";
const navy = "#0B1D3A";
const navyLight = "#132B52";
const cream = "#FAF8F5";
const warmGray = "#6B6560";
const lightGold = "#E8D5B0";

export default function BridgetteAssistant() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: navy, background: cream, minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }

        .nav-bar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 48px; transition: all 0.4s ease;
        }
        .nav-bar.scrolled {
          background: rgba(11,29,58,0.97); backdrop-filter: blur(12px);
          padding: 14px 48px; box-shadow: 0 2px 24px rgba(0,0,0,0.15);
        }
        .nav-logo {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600; font-size: 20px; letter-spacing: 2px; text-transform: uppercase;
          color: ${cream}; cursor: pointer;
        }
        .nav-links { display: flex; gap: 36px; list-style: none; }
        .nav-links li {
          font-family: 'Montserrat', sans-serif;
          font-size: 11px; font-weight: 500; letter-spacing: 2.5px; text-transform: uppercase;
          color: ${cream}; opacity: 0.8; cursor: pointer; transition: opacity 0.3s;
        }
        .nav-links li:hover { opacity: 1; }
        .hamburger { display: none; cursor: pointer; flex-direction: column; gap: 5px; z-index: 101; }
        .hamburger span { display: block; width: 24px; height: 1.5px; background: ${cream}; transition: all 0.3s ease; }
        .mobile-menu {
          display: none; position: fixed; inset: 0; background: ${navy};
          z-index: 99; flex-direction: column; align-items: center; justify-content: center; gap: 32px;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu li {
          list-style: none; font-family: 'Montserrat', sans-serif;
          font-size: 14px; font-weight: 400; letter-spacing: 3px; text-transform: uppercase;
          color: ${cream}; cursor: pointer; opacity: 0.8; transition: opacity 0.3s;
        }
        .mobile-menu li:hover { opacity: 1; }
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .hamburger { display: flex; }
          .nav-bar { padding: 16px 24px; }
          .nav-bar.scrolled { padding: 12px 24px; }
        }

        /* HERO - SPLIT LAYOUT WITH PHOTO */
        .hero {
          position: relative; min-height: 100vh;
          display: grid; grid-template-columns: 1fr 1fr;
          background: linear-gradient(170deg, ${navy} 0%, ${navyLight} 40%, #1a3a6a 100%);
          overflow: hidden;
        }
        .hero::before {
          content: ''; position: absolute; inset: 0;
          background: radial-gradient(ellipse at 30% 20%, rgba(201,169,110,0.08) 0%, transparent 60%),
                      radial-gradient(ellipse at 70% 80%, rgba(201,169,110,0.05) 0%, transparent 50%);
          z-index: 0;
        }
        .hero::after {
          content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 120px;
          background: linear-gradient(to bottom, transparent, ${cream}); z-index: 3;
        }
        .hero-text-side {
          position: relative; z-index: 2;
          display: flex; flex-direction: column; justify-content: center;
          padding: 120px 64px 120px 64px;
        }
        .hero-photo-side {
          position: relative; z-index: 2;
          display: flex; align-items: center; justify-content: center;
          padding: 80px 48px;
        }
        .hero-photo-frame {
          width: 340px; height: 440px; position: relative; overflow: visible;
        }
        .hero-photo-accent {
          position: absolute; top: 14px; left: 14px; right: -14px; bottom: -14px;
          border: 1px solid rgba(201,169,110,0.25); z-index: 0;
        }
        .hero-photo-inner {
          width: 100%; height: 100%; position: relative; z-index: 1; overflow: hidden;
          border: 1px solid rgba(201,169,110,0.4);
        }
        .hero-photo-placeholder {
          width: 100%; height: 100%;
          background: linear-gradient(145deg, rgba(201,169,110,0.08) 0%, rgba(11,29,58,0.3) 100%);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
        }
        .hero-photo-placeholder-icon {
          width: 72px; height: 72px; border-radius: 50%;
          border: 2px solid rgba(201,169,110,0.3);
          display: flex; align-items: center; justify-content: center; margin-bottom: 16px;
        }
        .hero-photo-placeholder-text {
          font-family: 'Montserrat', sans-serif;
          font-size: 10px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase;
          color: rgba(201,169,110,0.45);
        }

        @media (max-width: 900px) {
          .hero { grid-template-columns: 1fr; text-align: center; }
          .hero-text-side { padding: 140px 32px 40px; align-items: center; }
          .hero-photo-side { padding: 0 32px 100px; }
          .hero-photo-frame { width: 260px; height: 340px; }
          .hero-divider { margin: 24px auto; }
        }

        .hero-eyebrow {
          font-family: 'Montserrat', sans-serif;
          font-size: 11px; font-weight: 500; letter-spacing: 5px; text-transform: uppercase;
          color: ${goldAccent}; margin-bottom: 28px;
        }
        .hero-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(40px, 6vw, 72px); font-weight: 300; line-height: 1.1;
          color: ${cream}; margin-bottom: 16px;
        }
        .hero-name strong { font-weight: 600; }
        .hero-divider { width: 60px; height: 1px; background: ${goldAccent}; margin: 28px 0; }
        .hero-tagline {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(13px, 1.5vw, 15px); font-weight: 300; line-height: 1.8;
          color: rgba(250,248,245,0.7); max-width: 460px; margin-bottom: 40px;
        }
        .hero-cta {
          display: inline-block; font-family: 'Montserrat', sans-serif;
          font-size: 11px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase;
          color: ${navy}; background: ${goldAccent};
          padding: 16px 40px; border: none; cursor: pointer; transition: all 0.4s ease;
          align-self: flex-start;
        }
        @media (max-width: 900px) { .hero-cta { align-self: center; } }
        .hero-cta:hover { background: ${lightGold}; transform: translateY(-1px); }

        /* SECTION SHARED */
        .section-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 10px; font-weight: 600; letter-spacing: 4px; text-transform: uppercase;
          color: ${goldAccent}; margin-bottom: 16px;
        }
        .section-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(32px, 4.5vw, 52px); font-weight: 400; line-height: 1.2;
          color: ${navy}; margin-bottom: 24px;
        }

        /* ABOUT */
        .about { padding: 120px 48px; max-width: 960px; margin: 0 auto; }
        .about-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 20px; font-weight: 400; line-height: 1.85; color: #3a3530; margin-bottom: 24px;
        }
        .about-highlight { display: flex; gap: 48px; margin-top: 56px; flex-wrap: wrap; }
        .highlight-item { flex: 1; min-width: 180px; }
        .highlight-number {
          font-family: 'Cormorant Garamond', serif;
          font-size: 48px; font-weight: 600; color: ${goldAccent}; line-height: 1; margin-bottom: 8px;
        }
        .highlight-desc {
          font-family: 'Montserrat', sans-serif;
          font-size: 12px; font-weight: 400; letter-spacing: 1px; color: ${warmGray}; line-height: 1.6;
        }

        /* CREDENTIALS BAR */
        .credentials-bar {
          background: ${navy}; padding: 48px;
          display: flex; justify-content: center; gap: 64px; flex-wrap: wrap;
        }
        .credential { text-align: center; }
        .credential-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 10px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase;
          color: ${goldAccent}; margin-bottom: 6px;
        }
        .credential-value {
          font-family: 'Cormorant Garamond', serif; font-size: 18px; font-weight: 400; color: ${cream};
        }

        /* SERVICES */
        .services { padding: 120px 48px; max-width: 1100px; margin: 0 auto; }
        .services-intro {
          font-family: 'Cormorant Garamond', serif;
          font-size: 20px; line-height: 1.8; color: #3a3530; max-width: 680px; margin-bottom: 64px;
        }
        .services-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px;
        }
        .service-card {
          border: 1px solid rgba(11,29,58,0.1); padding: 40px 32px;
          transition: all 0.4s ease; position: relative; overflow: hidden;
        }
        .service-card::before {
          content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 3px;
          background: ${goldAccent}; transform: scaleX(0); transform-origin: left;
          transition: transform 0.4s ease;
        }
        .service-card:hover::before { transform: scaleX(1); }
        .service-card:hover { box-shadow: 0 8px 32px rgba(11,29,58,0.08); }
        .service-icon { font-size: 28px; margin-bottom: 20px; }
        .service-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px; font-weight: 600; color: ${navy}; margin-bottom: 12px;
        }
        .service-desc {
          font-family: 'Montserrat', sans-serif;
          font-size: 13px; font-weight: 300; line-height: 1.8; color: ${warmGray};
        }

        /* DUAL CTA */
        .dual-cta { display: grid; grid-template-columns: 1fr 1fr; min-height: 400px; }
        @media (max-width: 768px) { .dual-cta { grid-template-columns: 1fr; } }
        .cta-panel {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 80px 48px; text-align: center;
        }
        .cta-panel.dark { background: ${navy}; }
        .cta-panel.light { background: #f0ece6; }
        .cta-panel-eyebrow {
          font-family: 'Montserrat', sans-serif;
          font-size: 10px; font-weight: 600; letter-spacing: 4px; text-transform: uppercase;
          color: ${goldAccent}; margin-bottom: 16px;
        }
        .cta-panel-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(26px, 3vw, 36px); font-weight: 400; line-height: 1.3; margin-bottom: 16px;
        }
        .cta-panel.dark .cta-panel-heading { color: ${cream}; }
        .cta-panel.light .cta-panel-heading { color: ${navy}; }
        .cta-panel-desc {
          font-family: 'Montserrat', sans-serif;
          font-size: 13px; font-weight: 300; line-height: 1.8; max-width: 380px; margin-bottom: 32px;
        }
        .cta-panel.dark .cta-panel-desc { color: rgba(250,248,245,0.65); }
        .cta-panel.light .cta-panel-desc { color: ${warmGray}; }
        .cta-btn-outline {
          display: inline-block; font-family: 'Montserrat', sans-serif;
          font-size: 11px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase;
          padding: 14px 36px; cursor: pointer; transition: all 0.4s ease; background: none;
        }
        .cta-panel.dark .cta-btn-outline { color: ${goldAccent}; border: 1px solid ${goldAccent}; }
        .cta-panel.dark .cta-btn-outline:hover { background: ${goldAccent}; color: ${navy}; }
        .cta-panel.light .cta-btn-outline { color: ${navy}; border: 1px solid ${navy}; }
        .cta-panel.light .cta-btn-outline:hover { background: ${navy}; color: ${cream}; }

        /* PERSONAL / OFF THE CLOCK */
        .personal-section {
          padding: 80px 48px; max-width: 800px; margin: 0 auto; text-align: center;
        }
        .personal-divider {
          width: 40px; height: 1px; background: ${goldAccent}; margin: 0 auto 32px; opacity: 0.5;
        }
        .personal-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: 28px; font-weight: 400; font-style: italic; color: ${navy};
          margin-bottom: 20px;
        }
        .personal-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 19px; font-weight: 400; line-height: 1.85; color: ${warmGray};
        }

        /* CONTACT */
        .contact { padding: 120px 48px; max-width: 680px; margin: 0 auto; text-align: center; }
        .contact-form { margin-top: 48px; text-align: left; }
        .form-row { margin-bottom: 28px; }
        .form-label {
          display: block; font-family: 'Montserrat', sans-serif;
          font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase;
          color: ${warmGray}; margin-bottom: 8px;
        }
        .form-input {
          width: 100%; padding: 14px 0; border: none; border-bottom: 1px solid rgba(11,29,58,0.2);
          background: transparent; font-family: 'Cormorant Garamond', serif;
          font-size: 18px; color: ${navy}; outline: none; transition: border-color 0.3s;
        }
        .form-input:focus { border-color: ${goldAccent}; }
        .form-textarea {
          width: 100%; padding: 14px 0; border: none; border-bottom: 1px solid rgba(11,29,58,0.2);
          background: transparent; font-family: 'Cormorant Garamond', serif;
          font-size: 18px; color: ${navy}; outline: none; resize: vertical; min-height: 100px;
          transition: border-color 0.3s;
        }
        .form-textarea:focus { border-color: ${goldAccent}; }
        .form-submit {
          display: inline-block; margin-top: 12px; font-family: 'Montserrat', sans-serif;
          font-size: 11px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase;
          color: ${cream}; background: ${navy};
          padding: 16px 48px; border: none; cursor: pointer; transition: all 0.4s ease;
        }
        .form-submit:hover { background: ${goldAccent}; color: ${navy}; }
        .form-success {
          font-family: 'Cormorant Garamond', serif; font-size: 24px; color: ${navy}; margin-top: 48px;
        }

        .footer { background: ${navy}; padding: 48px; text-align: center; }
        .footer-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 16px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase;
          color: ${goldAccent}; margin-bottom: 12px;
        }
        .footer-contact {
          font-family: 'Montserrat', sans-serif;
          font-size: 12px; font-weight: 300; color: rgba(250,248,245,0.5); line-height: 2;
        }
        .footer-contact a { color: rgba(250,248,245,0.5); text-decoration: none; transition: color 0.3s; }
        .footer-contact a:hover { color: ${goldAccent}; }
        .footer-line { width: 40px; height: 1px; background: ${goldAccent}; margin: 24px auto 16px; opacity: 0.4; }
        .footer-copy {
          font-family: 'Montserrat', sans-serif;
          font-size: 10px; color: rgba(250,248,245,0.3); letter-spacing: 1px;
        }

        @media (max-width: 768px) {
          .about { padding: 80px 24px; }
          .services { padding: 80px 24px; }
          .contact { padding: 80px 24px; }
          .about-highlight { gap: 32px; }
          .credentials-bar { gap: 32px; padding: 36px 24px; }
          .dual-cta .cta-panel { padding: 60px 24px; }
          .personal-section { padding: 60px 24px; }
        }
      `}</style>

      {/* NAV */}
      <nav className={`nav-bar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-logo" onClick={() => scrollTo("home")}>Bridgette Swanson</div>
        <ul className="nav-links">
          {SECTIONS.map((s) => (
            <li key={s} onClick={() => scrollTo(s)}>
              {s === "home" ? "Home" : s.charAt(0).toUpperCase() + s.slice(1)}
            </li>
          ))}
        </ul>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </div>
      </nav>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {SECTIONS.map((s) => (
          <li key={s} onClick={() => scrollTo(s)}>
            {s === "home" ? "Home" : s.charAt(0).toUpperCase() + s.slice(1)}
          </li>
        ))}
      </div>

      {/* HERO - SPLIT: TEXT LEFT, PHOTO RIGHT */}
      <section id="home" className="hero">
        <div className="hero-text-side">
          <FadeIn delay={0.2}>
            <div className="hero-eyebrow">Executive Assistant &bull; Operations Professional</div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="hero-name"><strong>Bridgette</strong> Swanson</h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <div className="hero-divider" />
          </FadeIn>
          <FadeIn delay={0.8}>
            <p className="hero-tagline">
              Executive-level support refined in luxury environments.
              Six years of keeping operations seamless for executives,
              business owners, and high-net-worth clients.
            </p>
          </FadeIn>
          <FadeIn delay={1.0}>
            <button className="hero-cta" onClick={() => scrollTo("contact")}>Let's Connect</button>
          </FadeIn>
        </div>
        <div className="hero-photo-side">
          <FadeIn delay={0.6}>
            <div className="hero-photo-frame">
              <div className="hero-photo-accent" />
              <div className="hero-photo-inner">
                <div className="hero-photo-placeholder">
                  <div className="hero-photo-placeholder-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke={goldAccent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 32, height: 32 }}>
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div className="hero-photo-placeholder-text">Photo Coming Soon</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ABOUT - ALL BUSINESS */}
      <section id="about" className="about">
        <FadeIn>
          <div className="section-label">About</div>
          <h2 className="section-heading">Precision meets hospitality.</h2>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p className="about-text">
            From managing a team of nine at The Ritz-Carlton Residences to coordinating complex international
            travel for yacht company executives, my career has been built on one principle: anticipate the need
            before it becomes a request.
          </p>
        </FadeIn>
        <FadeIn delay={0.25}>
          <p className="about-text">
            I bring the white-glove standard of luxury hospitality to executive support — handling confidential
            communications, streamlining operations, and solving problems with discretion and composure. Whether
            supporting a C-suite leader full-time or helping a growing business stay organized on a project basis,
            I ensure nothing falls through the cracks.
          </p>
        </FadeIn>
        <FadeIn delay={0.35}>
          <div className="about-highlight">
            <div className="highlight-item">
              <div className="highlight-number"><AnimatedNumber target={3} duration={1200} /></div>
              <div className="highlight-desc">Industries served — luxury hospitality, marine, and private households</div>
            </div>
            <div className="highlight-item">
              <div className="highlight-number"><AnimatedNumber target={9} duration={1400} /></div>
              <div className="highlight-desc">Direct reports managed at The Ritz-Carlton Residences</div>
            </div>
            <div className="highlight-item">
              <div className="highlight-number" style={{ fontSize: "42px" }}>&lt;<AnimatedNumber target={2} duration={1000} /> yrs</div>
              <div className="highlight-desc">From Liaison to Residences Manager at The Ritz-Carlton</div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* CREDENTIALS BAR */}
      <FadeIn>
        <div className="credentials-bar">
          <div className="credential">
            <div className="credential-label">Most Recent</div>
            <div className="credential-value">Residences Manager, The Ritz-Carlton</div>
          </div>
          <div className="credential">
            <div className="credential-label">Certification</div>
            <div className="credential-value">Florida Licensed Community Association Manager</div>
          </div>
          <div className="credential">
            <div className="credential-label">Credential</div>
            <div className="credential-value">Florida Certified Notary Public</div>
          </div>
        </div>
      </FadeIn>

      {/* SERVICES */}
      <section id="services" className="services">
        <FadeIn>
          <div className="section-label">Services</div>
          <h2 className="section-heading">How I can help.</h2>
          <p className="services-intro">
            Whether you're looking for a dedicated executive assistant or need high-caliber support
            on a flexible, project-by-project basis — I bring the same level of care and professionalism
            to every engagement.
          </p>
        </FadeIn>
        <div className="services-grid">
          {[
            { icon: "📅", title: "Calendar & Travel Management", desc: "Complex scheduling across time zones, domestic and international travel coordination, and meticulous itinerary planning." },
            { icon: "✉️", title: "Communications & Gatekeeping", desc: "Screening and prioritizing correspondence, drafting responses, and managing the flow of information on your behalf." },
            { icon: "📋", title: "Operations & Process Design", desc: "Building SOPs, streamlining workflows, and creating systems that keep your business running smoothly behind the scenes." },
            { icon: "🤝", title: "Event & Meeting Coordination", desc: "End-to-end logistics for meetings, events, and off-sites — from vendor coordination to budget management." },
            { icon: "📊", title: "Financial Administration", desc: "Accounts payable and receivable, invoice management, expense tracking, and account reconciliations." },
            { icon: "🏢", title: "Client & Stakeholder Relations", desc: "Building trusted relationships through proactive outreach, personalized service, and consistent follow-through." },
          ].map((svc, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="service-card">
                <div className="service-icon">{svc.icon}</div>
                <div className="service-title">{svc.title}</div>
                <div className="service-desc">{svc.desc}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* DUAL CTA */}
      <div className="dual-cta">
        <FadeIn>
          <div className="cta-panel dark">
            <div className="cta-panel-eyebrow">For Employers</div>
            <h3 className="cta-panel-heading">Looking for a dedicated EA?</h3>
            <p className="cta-panel-desc">
              I'm currently exploring full-time executive assistant and operations roles
              with forward-thinking companies and leaders.
            </p>
            <button className="cta-btn-outline" onClick={() => scrollTo("contact")}>View My Background</button>
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="cta-panel light">
            <div className="cta-panel-eyebrow">For Business Owners</div>
            <h3 className="cta-panel-heading">Need executive-level support?</h3>
            <p className="cta-panel-desc">
              Not every business needs a full-time hire. I offer flexible, project-based
              assistant services tailored to your specific needs.
            </p>
            <button className="cta-btn-outline" onClick={() => scrollTo("contact")}>Let's Talk</button>
          </div>
        </FadeIn>
      </div>

      {/* PERSONAL - THE FUN PART, AT THE END */}
      <FadeIn>
        <div className="personal-section">
          <div className="personal-divider" />
          <h3 className="personal-heading">Off the Clock</h3>
          <p className="personal-text">
            When I'm not keeping operations running smoothly, you'll find me out on a paddleboard
            somewhere along the South Florida coast, hunting for seashells, or exploring the Keys with
            my fiancé. I bring the same energy to life that I bring to work — all in, always up for
            the next adventure.
          </p>
        </div>
      </FadeIn>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <FadeIn>
          <div className="section-label">Contact</div>
          <h2 className="section-heading">Start a conversation.</h2>
        </FadeIn>
        {!formSent ? (
          <FadeIn delay={0.15}>
            <div className="contact-form">
              <div className="form-row">
                <label className="form-label">Name</label>
                <input className="form-input" type="text" value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Your full name" />
              </div>
              <div className="form-row">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="your@email.com" />
              </div>
              <div className="form-row">
                <label className="form-label">Message</label>
                <textarea className="form-textarea" value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="How can I help?" />
              </div>
              <button className="form-submit" onClick={handleSubmit}>Send Message</button>
            </div>
          </FadeIn>
        ) : (
          <FadeIn>
            <p className="form-success">Thank you — I'll be in touch shortly.</p>
          </FadeIn>
        )}
      </section>

      <footer className="footer">
        <div className="footer-name">Bridgette Swanson</div>
        <div className="footer-contact">
          <a href="mailto:bridgettemswanson@gmail.com">bridgettemswanson@gmail.com</a><br />
          <a href="tel:3053310355">(305) 331-0355</a><br />
          Hollywood, FL
        </div>
        <div className="footer-line" />
        <div className="footer-copy">© 2026 Bridgette Swanson. All rights reserved.</div>
      </footer>
    </div>
  );
}
