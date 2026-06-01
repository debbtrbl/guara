import Header from './components/Header'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import ComoFunciona from './components/ComoFunciona'
import Beneficios from './components/Beneficios'
import ParaQuem from './components/ParaQuem'
import PorQueGuara from './components/PorQueGuara'
import CTAFinal from './components/CTAFinal'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <ComoFunciona />
        <Beneficios />
        <ParaQuem />
        <PorQueGuara />
        <CTAFinal />
      </main>
      <Footer />
    </>
  )
}
