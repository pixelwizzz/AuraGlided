import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import Showroom from './components/Showroom';
import Concierge from './components/Concierge';
import BespokeDesign from './components/BespokeDesign';
import CertificateVault from './components/CertificateVault';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container navbar-inner">
          <a href="#" className="navbar-logo">
            <span className="navbar-logo-icon">✦</span>
            <span className="navbar-logo-text">Aura & Gilded</span>
          </a>
          <div className="navbar-links">
            <a href="#showroom" className="navbar-link">Showroom</a>
            <a href="#bespoke" className="navbar-link">Bespoke</a>
            <a href="#concierge" className="navbar-link">Concierge</a>
            <a href="#vault" className="navbar-link">Vault</a>
          </div>
          <a href="#concierge" className="btn-primary btn-navbar">
            Book Consultation
          </a>
        </div>
      </nav>

      {/* Hero */}
      <Hero />

      {/* Services */}
      <section className="services">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">The Aura & Gilded Experience</span>
            <h2 className="section-title">Beyond the Ordinary</h2>
            <p className="section-desc">
              We bridge the tactile luxury of an in-person salon with the convenience of
              digital commerce—providing an elite experience for the world's most discerning collectors.
            </p>
          </div>
          <div className="services-grid">
            <ServiceCard
              icon="💎"
              title="Virtual Showroom"
              description="High-resolution imagery and 360° video views of every piece. Experience the brilliance from anywhere in the world."
              cta="Explore Collection"
              href="#showroom"
              gradient="emerald"
            />
            <ServiceCard
              icon="🤝"
              title="Private Concierge"
              description="Book virtual or in-person viewings with dedicated jewelry specialists. Personalized curation tailored to your taste."
              cta="Book a Viewing"
              href="#concierge"
              gradient="gold"
            />
            <ServiceCard
              icon="✍️"
              title="Bespoke Design"
              description="A step-by-step creative journey—select loose stones, choose settings, and collaborate with master artisans on custom pieces."
              cta="Start Designing"
              href="#bespoke"
              gradient="charcoal"
            />
            <ServiceCard
              icon="🔐"
              title="Certificate Vault"
              description="A secure digital locker for GIA/AGS certifications, appraisal documents, and full provenance records for every acquisition."
              cta="Access Vault"
              href="#vault"
              gradient="emerald"
            />
          </div>
        </div>
      </section>

      {/* Showroom */}
      <Showroom />

      {/* Bespoke Design */}
      <BespokeDesign />

      {/* Concierge */}
      <Concierge />

      {/* Certificate Vault */}
      <CertificateVault />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
