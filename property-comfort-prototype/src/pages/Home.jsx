import Hero from '../components/Hero.jsx'
import JourneyComparison from '../components/JourneyComparison.jsx'
import Services from '../components/Services.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import { properties } from '../data/business.js'

export default function Home({ onNavigate, onViewProperty }) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <JourneyComparison />

      <section className="featured">
        <div className="container">
          <p className="eyebrow eyebrow--center">Featured property</p>
          <h2 className="section-title section-title--center">Available now</h2>
          <div className="featured-grid">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} onView={onViewProperty} />
            ))}
          </div>
          <div className="featured-cta">
            <button className="btn btn-secondary" onClick={() => onNavigate('properties')}>
              See all properties
            </button>
          </div>
        </div>
      </section>

      <Services />
      <WhyChooseUs />
    </>
  )
}
