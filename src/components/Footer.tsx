export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-bg" aria-hidden="true" />
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="footer-logo">
              <span className="footer-logo-icon">✦</span>
              Aura & Gilded
            </h3>
            <p className="footer-tagline">
              Rare gemstones, high-jewelry, and bespoke diamond pieces for the discerning collector.
            </p>
            <div className="footer-social">
              <a href="#" className="footer-social-link" aria-label="Instagram">IG</a>
              <a href="#" className="footer-social-link" aria-label="Pinterest">PT</a>
              <a href="#" className="footer-social-link" aria-label="Vogue">VG</a>
            </div>
          </div>
          <div className="footer-links">
            <h4>Services</h4>
            <a href="#showroom">Virtual Showroom</a>
            <a href="#concierge">Private Concierge</a>
            <a href="#bespoke">Bespoke Design</a>
            <a href="#vault">Certificate Vault</a>
          </div>
          <div className="footer-links">
            <h4>Contact</h4>
            <a href="mailto:concierge@auraandgilded.com">concierge@auraandgilded.com</a>
            <a href="tel:+12125550900">+1 (212) 555-0900</a>
            <span>48 East 57th Street</span>
            <span>New York, NY 10022</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Aura & Gilded. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
