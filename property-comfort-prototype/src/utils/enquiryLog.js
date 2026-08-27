// Fire-and-forget log of enquiries to a Google Sheet, via an Apps Script web
// app deployed on the owner's Google account. This does not replace the
// WhatsApp message, it just keeps a copy in case the customer never sends it.
const ENQUIRY_LOG_URL =
  'https://script.google.com/macros/s/AKfycbwzD45FYXLFzyP0tKZb9Cjvmn_3m3WuHS_3cJ1jtEQ7AZvx1OqKPEleokQzzlZRxMfB/exec'

export function logEnquiry({ name, phone, property, message }) {
  const payload = { name, phone, property, message }

  // Content-Type text/plain avoids a CORS preflight the Apps Script web app
  // does not handle. mode: no-cors means we can't read the response, so
  // this is best-effort only and never blocks the WhatsApp handoff.
  fetch(ENQUIRY_LOG_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  }).catch((error) => {
    console.error('Could not log enquiry to the sheet, continuing to WhatsApp anyway.', error)
  })
}
