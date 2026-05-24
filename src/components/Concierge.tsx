export default function Concierge() {
  return (
    <section id="concierge" className="concierge">
      <div className="concierge-bg" aria-hidden="true" />
      <div className="container">
        <div className="concierge-grid">
          <div className="concierge-info">
            <div className="concierge-info-content">
              <span className="section-tag section-tag-light">Private Concierge</span>
              <h2 className="section-title section-title-light">Your Personal Jewelry Curator</h2>
              <p className="concierge-desc">
                Experience the unparalleled service of a dedicated jewelry specialist.
                Whether in our private salon or via a virtual consultation, we guide you
                through every facet of your acquisition—from selection to secure delivery.
              </p>
              <div className="concierge-features">
                <div className="concierge-feature">
                  <span className="concierge-feature-icon">🎯</span>
                  <div>
                    <strong>Personalized Curation</strong>
                    <p>Stones selected to your exact preferences</p>
                  </div>
                </div>
                <div className="concierge-feature">
                  <span className="concierge-feature-icon">🔍</span>
                  <div>
                    <strong>Expert Guidance</strong>
                    <p>GIA-trained gemologists at your service</p>
                  </div>
                </div>
                <div className="concierge-feature">
                  <span className="concierge-feature-icon">🤝</span>
                  <div>
                    <strong>White-Glove Delivery</strong>
                    <p>Insured, discreet, and tracked worldwide</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="concierge-form-wrapper">
            <form className="concierge-form" onSubmit={(e) => e.preventDefault()}>
              <h3 className="concierge-form-title">Book a Consultation</h3>
              <div className="concierge-form-fields">
                <div className="concierge-field">
                  <label htmlFor="name">Full Name</label>
                  <input id="name" type="text" placeholder="Your full name" className="concierge-input" />
                </div>
                <div className="concierge-field">
                  <label htmlFor="email">Email Address</label>
                  <input id="email" type="email" placeholder="your@email.com" className="concierge-input" />
                </div>
                <div className="concierge-field">
                  <label htmlFor="type">Consultation Type</label>
                  <select id="type" className="concierge-input concierge-select">
                    <option value="">Select a type</option>
                    <option value="viewing">Private Viewing</option>
                    <option value="bespoke">Bespoke Design</option>
                    <option value="appraisal">Appraisal & Valuation</option>
                    <option value="collection">Collection Curation</option>
                  </select>
                </div>
                <div className="concierge-field concierge-field-full">
                  <label htmlFor="message">Your Message</label>
                  <textarea id="message" rows={3} placeholder="Tell us about your vision..." className="concierge-input concierge-textarea" />
                </div>
              </div>
              <button type="submit" className="btn-primary btn-concierge">
                Send Inquiry
                <span className="btn-arrow">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
