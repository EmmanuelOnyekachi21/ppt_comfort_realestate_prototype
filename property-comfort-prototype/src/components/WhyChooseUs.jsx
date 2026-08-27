import { company } from '../data/business.js'

export default function WhyChooseUs() {
  return (
    <section className="why-us">
      <div className="container why-us-inner">
        <div>
          <p className="eyebrow">Why choose us</p>
          <h2 className="section-title">We don't just sell properties, we build lasting relationships.</h2>
          <p className="why-us-sub">
            Let us help you find, own, and enjoy your comfort home.
          </p>
        </div>
        <ul className="why-us-list">
          {company.whyChooseUs.map((point) => (
            <li key={point}>
              <span className="check" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path fill="currentColor" d="m9 16.2-3.5-3.5L4 14.2 9 19.2 20 8.2l-1.5-1.5z" />
                </svg>
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
