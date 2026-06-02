import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Nosotros from './components/Nosotros'
import AreasGrid from './components/AreasGrid'
import Conduccion from './components/Conduccion'
import Metodo from './components/Metodo'
import Cobranzas from './components/Cobranzas'
import Testimonios from './components/Testimonios'
import Diferenciales from './components/Diferenciales'
import FAQ from './components/FAQ'
import CTAFinal from './components/CTAFinal'
import Contacto from './components/Contacto'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Ir al contenido principal</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Nosotros />
        <AreasGrid />
        <Conduccion />
        <Metodo />
        <Cobranzas />
        <Testimonios />
        <Diferenciales />
        <FAQ />
        <CTAFinal />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
