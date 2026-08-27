export default function MapEmbed({ query, label }) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`
  return (
    <div className="map-embed">
      <iframe
        title={label || 'Location map'}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
