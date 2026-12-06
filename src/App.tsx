import { Hero } from './components/Hero.tsx'
import { Problem } from './components/Problem.tsx'
import { HowItWorks } from './components/HowItWorks.tsx'
import { Product } from './components/Product.tsx'
import { About } from './components/About.tsx'
import { Contact } from './components/Contact.tsx'
import { Footer } from './components/Footer.tsx'

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Problem />
        <HowItWorks />
        <Product />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
