const steps = [
  {
    title: 'Scope',
    body: "Drafts every trade's scope of work from the plans and specs, citing the sheet or spec section behind each line.",
  },
  {
    title: 'Takeoff',
    body: 'Assisted takeoff measures from the drawings; systems counts handle the counted items. Your estimators check the quantities.',
  },
  {
    title: 'Price',
    body: "Every line priced from your own past bids, with the basis shown, whether it's a conceptual budget or a detailed one.",
  },
  {
    title: 'Level',
    body: 'On bid day, checks each bid against the scope and plugs what a sub left out at your historical price.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="how" aria-labelledby="how-title">
      <div className="container how__inner">
        <span className="eyebrow">How it works</span>
        <h2 id="how-title" className="h2">
          Plans and specs in. A detailed budget out, in hours.
        </h2>

        <ol className="how__steps" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {steps.map((step, i) => (
            <li key={step.title} className="step">
              <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="roi">
          <span className="roi__figure">$63k–$73k</span>
          <p>
            per estimator, per year. That's $38k–$48k in time (30 bids a year, 16–20 hours saved per bid, at $80 an hour
            burdened) plus one avoided $25,000 scope miss. Multiply by the size of your team.
          </p>
        </div>

        <p className="how__note">
          Your estimators review and approve every step. The output lands in your own bid summary template.
        </p>
      </div>
    </section>
  )
}
