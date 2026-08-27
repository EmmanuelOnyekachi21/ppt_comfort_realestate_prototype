const oldSteps = ['Find us on Instagram', 'Scroll through flyers & posts', "Try to figure out how to enquire"]
const newSteps = ['Find us online', 'Browse available properties', 'View details & photos', 'Enquire on WhatsApp']

export default function JourneyComparison() {
  return (
    <section className="journey">
      <div className="container">
        <h2 className="section-title">Same properties. A much shorter path to them.</h2>
        <div className="journey-grid">
          <div className="journey-col journey-old">
            <p className="journey-label">Today, on Instagram</p>
            <ol className="journey-steps">
              {oldSteps.map((step, i) => (
                <li key={step}>
                  <span className="step-marker step-marker--old">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="journey-outcome journey-outcome--old">No clear way to contact you next.</p>
          </div>

          <div className="journey-col journey-new">
            <p className="journey-label">With a property showcase</p>
            <ol className="journey-steps">
              {newSteps.map((step, i) => (
                <li key={step}>
                  <span className="step-marker step-marker--new">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="journey-outcome journey-outcome--new">Straight into a WhatsApp enquiry.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
