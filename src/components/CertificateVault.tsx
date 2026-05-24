export default function CertificateVault() {
  return (
    <section id="vault" className="vault">
      <div className="container">
        <div className="vault-card">
          <div className="vault-icon-wrapper">
            <div className="vault-icon">
              <span>🔐</span>
            </div>
          </div>
          <h2 className="vault-title">Certificate Vault</h2>
          <p className="vault-desc">
            Every gemstone and piece of jewelry in our collection is accompanied by its original
            GIA or AGS certification. Your private digital vault provides secure, instant access
            to all documentation—including appraisal reports and provenance records.
          </p>
          <div className="vault-features">
            <div className="vault-feature">
              <span className="vault-feature-check">✓</span>
              GIA & AGS Certified
            </div>
            <div className="vault-feature">
              <span className="vault-feature-check">✓</span>
              Digital Document Locker
            </div>
            <div className="vault-feature">
              <span className="vault-feature-check">✓</span>
              Insurance-Ready Reports
            </div>
            <div className="vault-feature">
              <span className="vault-feature-check">✓</span>
              Provenance Tracking
            </div>
          </div>
          <button className="btn-primary" onClick={() => alert('Vault access coming soon. Schedule a consultation to learn more.')}>
            Access Your Vault
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
