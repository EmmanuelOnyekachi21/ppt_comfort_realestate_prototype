import { company } from '../data/business.js'

/**
 * Builds a wa.me link that opens WhatsApp with a pre-filled message.
 * This is the core "prototype" trick — no backend needed, WhatsApp does the work.
 */
export function buildWhatsAppLink(message, phoneNumber = company.whatsappNumber) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${phoneNumber}?text=${encoded}`
}

export function enquiryMessage({ name, phone, propertyName, propertyLocation, message }) {
  const base = propertyName
    ? `Hello Property Comfort, I am interested in the ${propertyName}${
        propertyLocation ? ` in ${propertyLocation}` : ''
      }. I would like to get more information and possibly book an inspection.`
    : `Hello Property Comfort, I would like more information about your available properties.`

  const parts = [base]
  if (name) parts.push(`My name is ${name}.`)
  if (phone) parts.push(`You can reach me on ${phone}.`)
  if (message) parts.push(message)
  return parts.join(' ')
}

export function inspectionMessage({ propertyName, propertyLocation }) {
  return `Hello Property Comfort, I would like to book an inspection for the ${propertyName} in ${propertyLocation}. Please let me know the available dates.`
}
