import { Logo } from './Logo.tsx'
import heroBudget from '../assets/hero-budget.jpg'

const navLinks = [
  { href: '#how', label: 'How it works' },
  { href: '#product', label: 'Product' },
  { href: '#about', label: 'About' },
]

export function Hero() {
  return (
    <div className="hero-band">
      <nav aria-label="Main" className="container nav">
        <Logo href="#top" />
        <div className="nav__links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav__link">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn btn--solid">
            Book a pilot
          </a>
        </div>
      </nav>

      <header id="top" className="container hero">
        <span className="eyebrow eyebrow--light">Preconstruction software for general contractors</span>
        <h1>Your plans. Your history. A budget built on Precedent.</h1>
        <p className="hero__lede">
          Drop in the plans and specs. Precedent drafts the scope, quantities and pricing from your own past bids. Your
          estimators review instead of rebuild.
        </p>
        <div className="hero__ctas">
          <a href="#contact" className="btn btn--solid btn--lg">
            Book a pilot
          </a>
          <a href="#how" className="btn btn--outline btn--lg">
            See how it works
          </a>
        </div>
        <div className="hero__shot">
          <img
            src={heroBudget}
            width={2160}
            height={1350}
            alt="Precedent's detailed budget screen: a draft concrete scope, pricing options and a live bid summary preview"
          />
        </div>
      </header>
    </div>
  )
}
