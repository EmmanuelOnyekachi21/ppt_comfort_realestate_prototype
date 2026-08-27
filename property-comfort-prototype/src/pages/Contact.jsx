import { company } from '../data/business.js'
import { buildWhatsAppLink } from '../utils/whatsapp.js'
import MapEmbed from '../components/MapEmbed.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'

export default function Contact() {
  return (
    <section className="page-section">
      <div className="container">
        <p className="eyebrow eyebrow--center">Contact</p>
        <h1 className="section-title section-title--center">Talk to Property Comfort</h1>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-item">
              <p className="footer-heading">Phone</p>
              <p>{company.phones.join(' / ')}</p>
            </div>
            <div className="contact-item">
              <p className="footer-heading">Email</p>
              <p>{company.email}</p>
            </div>
            <div className="contact-item">
              <p className="footer-heading">Instagram</p>
              <p>@{company.instagramHandle}</p>
            </div>
            <div className="contact-item">
              <p className="footer-heading">Office</p>
              <p>{company.address}</p>
            </div>
            <a
              className="btn btn-whatsapp btn-block"
              href={buildWhatsAppLink("Hello Property Comfort, I'd like some information about your properties.")}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
            <MapEmbed query={company.address} label="Property Comfort office" />
          </div>

          <div className="contact-form">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  )
}
