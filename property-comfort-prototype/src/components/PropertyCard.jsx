export default function PropertyCard({ property, onView }) {
  const primaryPrice = property.priceOptions?.[0]

  return (
    <article className="property-card">
      <div className="property-card-image">
        <img src={property.image} alt={property.name} />
        <span className="badge">{property.type}</span>
      </div>
      <div className="property-card-body">
        <h3>{property.name}</h3>
        <p className="property-location">{property.location}</p>
        <p className="property-price">
          {primaryPrice ? (
            <>
              {primaryPrice.value}
              <span className="property-price-note"> {primaryPrice.note}</span>
            </>
          ) : (
            'Price on request'
          )}
        </p>
        <p className="property-desc">{property.shortDescription}</p>
        <button className="btn btn-primary btn-block" onClick={() => onView(property.id)}>
          View Property
        </button>
      </div>
    </article>
  )
}
