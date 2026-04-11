import { useState } from "react";
import "./dental.css";
import {
  clinicHighlights,
  clinicPhotos,
  faqs,
  includedItems,
  officeHours,
  patientReviews,
  services,
  treatmentSteps,
  trustStats,
} from "./siteContent";

function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const year = new Date().getFullYear();
  const phoneLink = "tel:+16175550129";
  const phoneLabel = "+1 (617) 555-0129";
  const mapsLink = "https://maps.google.com/?q=Back+Bay,+Boston,+MA";

  return (
    <div className="clinic-page">
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      <header className="site-header">
        <div className="container header-row">
          <a className="brand" href="#top" aria-label="North Vale Dental home">
            <span className="brand-mark">NV</span>
            <span className="brand-copy">
              <strong>North Vale Dental</strong>
              <small>Private clinic website demo</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            <a href="#services">Treatments</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="btn btn-primary btn-header" href="#contact">
            Book consult
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="container hero-layout">
            <div className="hero-copy">
              <span className="eyebrow">Premium dental clinic</span>
              <h1>A modern clinic demo built to feel calm, credible, and ready for real patients.</h1>
              <p className="hero-text">
                This concept shows how a private dental practice can present cosmetic, family,
                and restorative care with better structure, stronger trust signals, and a booking
                flow that feels clear from the first screen.
              </p>

              <div className="hero-actions">
                <a className="btn btn-primary" href={phoneLink}>
                  Request consultation
                </a>
                <a className="btn btn-secondary" href="#services">
                  View treatments
                </a>
              </div>

              <div className="trust-grid">
                {trustStats.map((item) => (
                  <article className="trust-card" key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </article>
                ))}
              </div>
            </div>

            <div className="hero-stage">
              <section className="stage-card" aria-label="Clinic positioning preview">
                <span className="card-label">Private practice positioning</span>
                <h2>Built to create trust before the first appointment is ever booked.</h2>
                <p>
                  Instead of reading like a generic healthcare template, the page leads with
                  treatment clarity, consultation context, availability, and a cleaner visual
                  language that feels premium without feeling cold.
                </p>

                <div className="diagram-board" aria-hidden="true">
                  <div className="diagram-core">
                    <strong>North Vale</strong>
                    <span>Cosmetic and family dentistry</span>
                  </div>
                  <article className="diagram-node node-one">
                    <strong>Digital exams</strong>
                    <span>Clear first-step intake</span>
                  </article>
                  <article className="diagram-node node-two">
                    <strong>Smile design</strong>
                    <span>Cosmetic focus without hype</span>
                  </article>
                  <article className="diagram-node node-three">
                    <strong>Flexible pacing</strong>
                    <span>Phased treatment planning</span>
                  </article>
                </div>
              </section>

              <aside className="consult-card">
                <span className="card-label">Consultation snapshot</span>
                <h3>Everything a patient looks for is visible without feeling crowded.</h3>

                <div className="consult-list">
                  <div className="consult-row">
                    <span>Next opening</span>
                    <strong>Tuesday, 9:30 AM</strong>
                  </div>
                  <div className="consult-row">
                    <span>Clinic area</span>
                    <strong>Back Bay, Boston</strong>
                  </div>
                  <div className="consult-row">
                    <span>Financing</span>
                    <strong>Flexible monthly options</strong>
                  </div>
                  <div className="consult-row">
                    <span>Insurance</span>
                    <strong>Out-of-network support</strong>
                  </div>
                </div>

                <div className="consult-actions">
                  <a className="btn btn-primary" href={phoneLink}>
                    Call clinic
                  </a>
                  <a className="btn btn-secondary" href={mapsLink} target="_blank" rel="noreferrer">
                    Open map
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="section section-highlights">
          <div className="container highlight-grid">
            {clinicHighlights.map((item) => (
              <article className="highlight-card" key={item.title}>
                <span className="mini-kicker">{item.kicker}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-services" id="services">
          <div className="container section-grid">
            <div className="section-copy">
              <span className="eyebrow">Treatments</span>
              <h2>Service blocks that feel premium, realistic, and easy for a real clinic to adopt.</h2>
              <p>
                The structure works for a cosmetic studio, a family practice, or a hybrid clinic.
                Treatments are grouped clearly so patients understand what the practice offers
                before they ever make contact.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.name}>
                  <span className="service-note">{service.note}</span>
                  <h3>{service.name}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-journey" id="experience">
          <div className="container journey-layout">
            <div className="journey-copy">
              <span className="eyebrow eyebrow-inverse">Patient journey</span>
              <h2>Designed to answer the questions that usually slow down a booking decision.</h2>
              <p>
                A premium dental site should reduce hesitation. That means a calm first impression,
                a clear explanation of care, and enough practical detail that the clinic feels
                real rather than over-designed.
              </p>
            </div>

            <div className="step-grid">
              {treatmentSteps.map((item) => (
                <article className="step-card" key={item.step}>
                  <span className="step-number">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-proof" id="contact">
          <div className="container proof-layout">
            <div className="review-stack">
              <span className="eyebrow">Patient feedback</span>
              <h2>Social proof that sounds grounded, local, and believable.</h2>

              <div className="review-grid">
                {patientReviews.map((review) => (
                  <article className="review-card" key={review.name}>
                    <div className="review-head">
                      <strong>{review.name}</strong>
                      <span>{review.role}</span>
                    </div>
                    <div className="review-rating">5-star review</div>
                    <p>{review.text}</p>
                  </article>
                ))}
              </div>
            </div>

            <aside className="visit-card">
              <span className="card-label">Visit the clinic</span>
              <h3>Back Bay, Boston, MA</h3>
              <p>
                The contact section is practical on purpose. It gives patients enough confidence
                to call, book, or find the office without turning the bottom of the page into
                a cluttered directory.
              </p>

              <figure className="photo-frame visit-photo">
                <img
                  className="clinic-photo"
                  src={clinicPhotos.interior.image}
                  alt={clinicPhotos.interior.alt}
                />
              </figure>

              <div className="hours-card">
                {officeHours.map(([day, time]) => (
                  <div className="hours-row" key={day}>
                    <span>{day}</span>
                    <span>{time}</span>
                  </div>
                ))}
              </div>

              <div className="insurance-strip">
                <span>Digital scans</span>
                <span>Flexible financing</span>
                <span>Saturday hygiene</span>
              </div>

              <div className="visit-actions">
                <a className="btn btn-primary" href={phoneLink}>
                  Call {phoneLabel}
                </a>
                <a className="btn btn-secondary" href={mapsLink} target="_blank" rel="noreferrer">
                  Get directions
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section className="section">
          <div className="container faq-layout">
            <div className="section-copy section-copy-compact">
              <span className="eyebrow">FAQ</span>
              <h2>Short answers for the last questions patients ask before they reach out.</h2>
            </div>

            <div className="faq-list">
              {faqs.map((item, index) => {
                const isOpen = openFaq === index;

                return (
                  <article className={`faq-card${isOpen ? " is-open" : ""}`} key={item.question}>
                    <button
                      type="button"
                      className="faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>
                      <span className="faq-icon">{isOpen ? "-" : "+"}</span>
                    </button>
                    {isOpen ? <p className="faq-answer">{item.answer}</p> : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container final-panel">
            <div className="final-copy">
              <span className="eyebrow eyebrow-inverse">Launch-ready demo</span>
              <h2>A premium dental clinic concept that already feels ready for real-world adaptation.</h2>
              <p>
                Clean hierarchy, treatment categories, trust signals, patient proof, contact
                detail, and responsive structure are already in place. Real branding and real
                clinic content can be swapped in quickly.
              </p>
            </div>

            <div className="final-card">
              <span className="card-label">Included in this concept</span>
              <div className="include-grid">
                {includedItems.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <a className="btn btn-primary btn-full" href={phoneLink}>
                Request consultation
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-row">
          <div>&copy; {year} North Vale Dental</div>
          <div className="footer-meta">
            <span>Premium dental clinic demo</span>
            <span>{phoneLabel}</span>
            <span>React and Vite portfolio concept</span>
          </div>
        </div>
      </footer>

      <div className="mobile-bar">
        <a className="btn btn-primary" href={phoneLink}>
          Book consultation
        </a>
      </div>
    </div>
  );
}

export default App;
