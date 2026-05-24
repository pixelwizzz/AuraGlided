export default function Showroom() {
  const pieces = [
    { name: 'Colombian Emerald', type: '5.24 ct', gradient: 'linear-gradient(135deg, #0d5e4a, #1a7a62, #0d5e4a)', icon: '💎' },
    { name: 'Burma Ruby', type: '3.18 ct', gradient: 'linear-gradient(135deg, #8b1a1a, #c0392b, #8b1a1a)', icon: '❤️' },
    { name: 'Kashmir Sapphire', type: '6.42 ct', gradient: 'linear-gradient(135deg, #1a237e, #3f51b5, #1a237e)', icon: '💙' },
    { name: 'Diamond Solitaire', type: '2.08 ct D VVS1', gradient: 'linear-gradient(135deg, #bdc3c7, #ffffff, #bdc3c7)', icon: '✨' },
    { name: 'Paraiba Tourmaline', type: '1.85 ct', gradient: 'linear-gradient(135deg, #006064, #00bcd4, #006064)', icon: '💚' },
    { name: 'Padparadscha Sapphire', type: '4.02 ct', gradient: 'linear-gradient(135deg, #d84315, #ff8a65, #d84315)', icon: '🧡' },
  ];

  return (
    <section id="showroom" className="showroom">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Virtual Showroom</span>
          <h2 className="section-title">The Aura Collection</h2>
          <p className="section-desc">
            Each piece is hand-selected for its exceptional color, clarity, and provenance.
            Explore our curated selection of investment-grade gemstones and bespoke jewelry.
          </p>
        </div>
        <div className="showroom-grid">
          {pieces.map((piece, i) => (
            <div key={i} className="showroom-piece">
              <div className="showroom-piece-image" style={{ background: piece.gradient }}>
                <div className="showroom-piece-overlay">
                  <span className="showroom-piece-icon">{piece.icon}</span>
                </div>
                <div className="showroom-piece-shine" />
              </div>
              <div className="showroom-piece-info">
                <h4>{piece.name}</h4>
                <span className="showroom-piece-type">{piece.type}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="showroom-cta">
          <p className="showroom-cta-text">
            Schedule a private viewing to experience the full brilliance in person or via our 360° virtual consultation.
          </p>
          <a href="#concierge" className="btn-primary">
            Request Private Viewing
            <span className="btn-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
