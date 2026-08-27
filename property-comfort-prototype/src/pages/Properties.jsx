import PropertyCard from '../components/PropertyCard.jsx'
import { properties, comingSoonNote } from '../data/business.js'
import { buildWhatsAppLink } from '../utils/whatsapp.js'

export default function Properties({ onViewProperty }) {
  return (
    <section className="page-section">
      <div className="container">
        <p className="eyebrow eyebrow--center">Properties</p>
        <h1 className="section-title section-title--center">Everything currently available</h1>
        <div className="properties-grid">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} onView={onViewProperty} />
          ))}

          <article className="property-card property-card--placeholder">
            <div className="property-card-body property-card-body--centered">
              <h3>{comingSoonNote.title}</h3>
              <p className="property-desc">{comingSoonNote.description}</p>
              <a
                className="btn btn-whatsapp btn-block"
                href={buildWhatsAppLink('Hello Property Comfort, please send me your current list of available properties.')}
                target="_blank"
                rel="noreferrer"
              >
                Ask on WhatsApp
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
