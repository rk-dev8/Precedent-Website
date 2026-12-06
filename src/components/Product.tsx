import askPrecedent from '../assets/ask-precedent.jpg'
import subIntelligence from '../assets/sub-intelligence.jpg'
import projectPulse from '../assets/project-pulse.jpg'
import varianceTracking from '../assets/variance-tracking.jpg'

type Feature = {
  title: string
  paragraphs: string[]
  image: string
  alt: string
}

const features: Feature[] = [
  {
    title: 'Bid Vault and Ask Precedent',
    paragraphs: [
      "One source of truth for every bid you've ever received. No more digging through old files for a number that may be out of date, and no relying on one estimator's memory for unit costs.",
      'Ask questions in plain English: cost trends by trade, the strongest subs by project type, the two low bidders on any past job and why they were apart.',
    ],
    image: askPrecedent,
    alt: 'Ask Precedent answering which two subs were low on each trade of a past school bid',
  },
  {
    title: 'Subcontractor intelligence',
    paragraphs: [
      "Analyzes how every sub bids for you over time: what they usually leave out, how often they're low, how their pricing tracks inflation, and how they compare to the median for the scope.",
      "Precedent flags the risk before you carry the number: a bid that looks too good, a sub that always adds hatches after award, a trade with only one real bidder. Every flag says check this, not that it's excluded.",
    ],
    image: subIntelligence,
    alt: "Subcontractor intelligence: a glazing sub's bid history, win rate, price versus median and what their past bids typically left out",
  },
  {
    title: 'Project Pulse',
    paragraphs: [
      "Every pursuit in one view, built for the weekly or daily precon meeting. See the health of each project, sub coverage by trade, and the scope gaps and bid risks hiding in bids you've already received.",
      'Each estimator owns their project and walks the department through it.',
    ],
    image: projectPulse,
    alt: 'Project Pulse: every pursuit listed with health, lead estimator, stage, bid coverage and risks',
  },
  {
    title: 'Variance tracking',
    paragraphs: [
      'Compare conceptual budgets, bids and final costs across every job. Learn which trades your team runs light or heavy on, and the jobs behind each number, so the next budget is sharper than the last.',
    ],
    image: varianceTracking,
    alt: 'Variance tracking across all projects, by division, with range bands',
  },
]

function FeatureRow({ feature, reverse }: { feature: Feature; reverse: boolean }) {
  const text = (
    <div className="feature__text">
      <h3>{feature.title}</h3>
      {feature.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  )
  const shot = (
    <div className="feature__shot">
      <img src={feature.image} width={2160} height={1350} alt={feature.alt} loading="lazy" />
    </div>
  )

  return (
    <div className={reverse ? 'feature feature--reverse' : 'feature'}>
      {reverse ? (
        <>
          {shot}
          {text}
        </>
      ) : (
        <>
          {text}
          {shot}
        </>
      )}
    </div>
  )
}

export function Product() {
  return (
    <section id="product" className="container product" aria-labelledby="product-title">
      <div className="product__intro">
        <span className="eyebrow">What your team gets</span>
        <h2 id="product-title" className="h2">
          Every estimator working from the same proven numbers.
        </h2>
      </div>

      {features.map((feature, i) => (
        <FeatureRow key={feature.title} feature={feature} reverse={i % 2 === 1} />
      ))}
    </section>
  )
}
