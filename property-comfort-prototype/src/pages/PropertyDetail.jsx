import { properties } from '../data/business.js'
import { buildWhatsAppLink, inspectionMessage } from '../utils/whatsapp.js'
import MapEmbed from '../components/MapEmbed.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'

export default function PropertyDetail({ propertyId, onNavigate }) {
  const property = properties.find((p) => p.id === propertyId)

  if (!property) {
    return (
      <section className="page-section">
        <div className="container">
          <p>We couldn't find that property.</p>
          <button className="btn btn-primary" onClick={() => onNavigate('properties')}>
            Back to properties
          </button>
        </div>
      </section>
    )
  }

  function scrollToForm() {
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="page-section">
      <div className="container">
        <button className="back-link" onClick={() => onNavigate('properties')}>
          &larr; Back to properties
        </button>

        <div className="detail-grid">
          <div className="detail-gallery">
            <img src={property.image} alt={property.name} />
          </div>

          <div className="detail-info">
            <span className="badge badge--inline">{property.type}</span>
            <h1>{property.name}</h1>
            <p className="property-location">{property.location}</p>

            <div className="price-options">
              {property.priceOptions.map((opt) => (
                <div className="price-option" key={opt.label}>
                  <p className="price-option-label">{opt.label}</p>
                  <p className="price-option-value">{opt.value}</p>
                  <p className="price-option-note">{opt.note}</p>
                </div>
              ))}
            </div>
            {property.priceNote && <p className="price-fineprint">{property.priceNote}</p>}

            <div className="detail-actions">
              <button className="btn btn-primary" onClick={scrollToForm}>
                I'm Interested
              </button>
              <a
                className="btn btn-secondary"
                href={buildWhatsAppLink(
                  inspectionMessage({ propertyName: property.name, propertyLocation: property.location })
                )}
                target="_blank"
                rel="noreferrer"
              >
                Book Inspection
              </a>
              <a
                className="btn btn-whatsapp"
                href={buildWhatsAppLink(
                  `Hello Property Comfort, I am interested in the ${property.name} in ${property.location}. I would like to get more information and possibly book an inspection.`
                )}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        <div className="detail-secondary">
          <div className="detail-features">
            <h2>Key features</h2>
            <ul>
              {property.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h2>Description</h2>
            <p>{property.description}</p>
          </div>

          <div className="detail-map">
            <h2>Location</h2>
            <MapEmbed query={property.mapQuery} label={property.name} />
          </div>
        </div>

        <div className="detail-enquiry" id="enquiry">
          <h2>Send an enquiry</h2>
          <p className="why-us-sub">We'll open WhatsApp with your details already filled in.</p>
          <EnquiryForm defaultPropertyId={property.id} />
        </div>
      </div>
    </section>
  )
}
