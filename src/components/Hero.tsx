export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-pattern" aria-hidden="true" />
      <div className="hero-sparkles" aria-hidden="true">
        {[...Array(12)].map((_, i) => (
          <span key={i} className="hero-sparkle" style={{ animationDelay: `${i * 0.8}s`, left: `${(i * 8.3 + 3) % 100}%`, top: `${(i * 7.7 + 5) % 100}%` }}>✦</span>
        ))}
      </div>
      <div className="container hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Rare & Investment-Grade Gemstones
        </div>
        <h1 className="hero-title">
          <span className="hero-title-line">Timeless Elegance,</span>
          <span className="hero-title-line hero-title-accent">Uncompromising Quality</span>
        </h1>
        <p className="hero-subtitle">
          A premier digital boutique for discerning collectors. Discover rare gemstones,
          bespoke diamond pieces, and high-jewelry—curated for those who seek the extraordinary.
        </p>
        <div className="hero-actions">
          <a href="#showroom" className="btn-primary btn-hero">
            Explore Collection
            <span className="btn-arrow">→</span>
          </a>
          <a href="#concierge" className="btn-outline btn-hero">
            Book a Consultation
          </a>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-value">200+</span>
            <span className="hero-stat-label">Rare Gemstones</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-value">GIA</span>
            <span className="hero-stat-label">Certified</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-value">15+</span>
            <span className="hero-stat-label">Years Expertise</span>
          </div>
        </div>
      </div>
    </section>
  );
}
