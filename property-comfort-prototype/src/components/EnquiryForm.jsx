import { useState, useEffect } from 'react'
import { properties } from '../data/business.js'
import { buildWhatsAppLink, enquiryMessage } from '../utils/whatsapp.js'
import { logEnquiry } from '../utils/enquiryLog.js'

export default function EnquiryForm({ defaultPropertyId = '', id }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [propertyId, setPropertyId] = useState(defaultPropertyId)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (defaultPropertyId) setPropertyId(defaultPropertyId)
  }, [defaultPropertyId])

  const selectedProperty = properties.find((p) => p.id === propertyId)

  function handleSubmit(e) {
    e.preventDefault()
    logEnquiry({
      name,
      phone,
      property: selectedProperty?.name || 'General enquiry',
      message,
    })
    const text = enquiryMessage({
      name,
      phone,
      propertyName: selectedProperty?.name,
      propertyLocation: selectedProperty?.location,
      message,
    })
    window.open(buildWhatsAppLink(text), '_blank', 'noopener')
  }

  return (
    <form className="enquiry-form" id={id} onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="ef-name">Name</label>
        <input
          id="ef-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor="ef-phone">Phone number</label>
        <input
          id="ef-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. 0803 XXX XXXX"
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor="ef-property">Property interested in</label>
        <select id="ef-property" value={propertyId} onChange={(e) => setPropertyId(e.target.value)}>
          <option value="">General enquiry</option>
          {properties.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
      <div className="form-row">
        <label htmlFor="ef-message">Message (optional)</label>
        <textarea
          id="ef-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Anything else you'd like to add?"
          rows={3}
        />
      </div>
      <button type="submit" className="btn btn-whatsapp btn-block">
        Send Enquiry on WhatsApp
      </button>
      <p className="form-hint">This opens WhatsApp with your message already filled in and also saves a copy of your enquiry for Property Comfort.</p>
    </form>
  )
}
