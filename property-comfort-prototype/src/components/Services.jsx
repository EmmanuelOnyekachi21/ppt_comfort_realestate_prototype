import { company } from '../data/business.js'

const icons = {
  'Property Sales': (
    <svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M12 3 2 12h3v9h6v-6h2v6h6v-9h3z"/></svg>
  ),
  'Property Management': (
    <svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M4 21V9l8-6 8 6v12h-6v-7h-4v7z"/></svg>
  ),
  'Real Estate Investment Advisory': (
    <svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M4 20V10h3v10zm6.5 0V4h3v16zM17 20v-7h3v7z"/></svg>
  ),
  'Land Sales & Development': (
    <svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M3 20h18v2H3zm2-2 4-8 3 5 3-6 4 9z"/></svg>
  ),
}

export default function Services() {
  return (
    <section className="services">
      <div className="container">
        <p className="eyebrow eyebrow--center">Our services</p>
        <h2 className="section-title section-title--center">What Property Comfort helps you do</h2>
        <div className="services-grid">
          {company.services.map((service) => (
            <div className="service-card" key={service}>
              <span className="service-icon">{icons[service]}</span>
              <p>{service}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
