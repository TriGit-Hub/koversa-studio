import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Showcase from './components/Showcase/Showcase'
import WhyKonversa from './components/WhyKonversa/WhyKonversa'
import Work from './components/Work/Work'
import Pricing from './components/Pricing/Pricing'
import Process from './components/Process/Process'
import CTA from './components/CTA/CTA'
import Footer from './components/Footer/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Showcase />
        <WhyKonversa />
        <Work />
        <Pricing />
        <Process />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
