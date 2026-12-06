export function Contact() {
  return (
    <section id="contact" className="container contact" aria-labelledby="contact-title">
      <div className="contact__copy">
        <span className="eyebrow">Now booking pilots for 2027</span>
        <h2 id="contact-title" className="h2">
          See it on one of your own past projects.
        </h2>
        <p>
          A pilot loads your past bids and runs one project you've already bid from plans to a draft budget, side by side
          with what your team built. Your data stays yours, kept separate and private.
        </p>
      </div>

      <address className="contact__card" style={{ fontStyle: 'normal' }}>
        <span className="contact__name">Tanner Sparks</span>
        <span className="contact__role">Founder · 10+ years in commercial preconstruction</span>
        <a href="mailto:tanner@precedentprecon.com">tanner@precedentprecon.com</a>
        <a href="tel:+19703013820">970-301-3820</a>
      </address>
    </section>
  )
}
