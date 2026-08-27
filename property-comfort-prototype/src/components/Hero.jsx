import { company } from '../data/business.js'
import { buildWhatsAppLink } from '../utils/whatsapp.js'

export default function Hero({ onNavigate }) {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">{company.rc} &middot; {company.tagline}</p>
          <h1>
            Your dream property, <span className="accent">without the guesswork.</span>
          </h1>
          <p className="hero-sub">{company.intro}</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => onNavigate('properties')}>
              View Properties
            </button>
            <a
              className="btn btn-whatsapp"
              href={buildWhatsAppLink("Hello Property Comfort, I'd like some information about your properties.")}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src="/images/property-comfort-flyer.jpg"
            alt="Property Comfort Real Estate Global Ltd — your dream property awaits"
          />
        </div>
      </div>
    </section>
  )
}
