import { Logo } from './Logo.tsx'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo size={18} />
        <span>Screens show sample data. © 2026 Precedent</span>
      </div>
    </footer>
  )
}
