interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  cta?: string;
  href?: string;
  gradient?: 'emerald' | 'gold' | 'charcoal';
}

export default function ServiceCard({
  icon,
  title,
  description,
  cta,
  href,
  gradient = 'emerald',
}: ServiceCardProps) {
  const Tag = href ? 'a' : 'div';
  const linkProps = href ? { href } : {};

  return (
    <Tag className={`service-card service-card-${gradient}`} {...linkProps}>
      <div className={`service-card-icon service-card-icon-${gradient}`}>
        <span>{icon}</span>
      </div>
      <h3 className="service-card-title">{title}</h3>
      <p className="service-card-desc">{description}</p>
      {cta && (
        <span className="service-card-cta">
          {cta}
          <span className="service-card-arrow">→</span>
        </span>
      )}
    </Tag>
  );
}
