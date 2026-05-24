export default function BespokeDesign() {
  const steps = [
    {
      number: '01',
      title: 'Select Your Stone',
      desc: 'Browse our collection of rare, certified gemstones or source a specific stone through our global network.',
      icon: '💎',
    },
    {
      number: '02',
      title: 'Choose Your Setting',
      desc: 'Work with our designers to create a setting that complements your stone—from classic solitaires to avant-garde masterpieces.',
      icon: '✍️',
    },
    {
      number: '03',
      title: 'Review & Refine',
      desc: 'Receive detailed renderings and 3D previews. Refine every detail until it is perfect, then our master artisans bring it to life.',
      icon: '✨',
    },
  ];

  return (
    <section id="bespoke" className="bespoke">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Bespoke Design</span>
          <h2 className="section-title">Create Something Uniquely Yours</h2>
          <p className="section-desc">
            From initial sketch to final polish, our master artisans and designers collaborate with you
            to create a one-of-a-kind piece that captures your vision.
          </p>
        </div>
        <div className="bespoke-steps">
          {steps.map((step, i) => (
            <div key={i} className="bespoke-step">
              <div className="bespoke-step-number">{step.number}</div>
              <div className="bespoke-step-icon">{step.icon}</div>
              <h3 className="bespoke-step-title">{step.title}</h3>
              <p className="bespoke-step-desc">{step.desc}</p>
              {i < steps.length - 1 && <div className="bespoke-step-connector" aria-hidden="true" />}
            </div>
          ))}
        </div>
        <div className="bespoke-cta">
          <a href="#concierge" className="btn-primary">
            Start Your Design Journey
            <span className="btn-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
