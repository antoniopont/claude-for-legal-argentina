import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]
const WA_URL = 'https://wa.me/5493794789327'

export default function CTAFinal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const handleConsulta = (e) => {
    e.preventDefault()
    document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      aria-labelledby="cta-title"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2520 100%)',
      }}
    >
      {/* Subtle golden grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#c9a96e 1px, transparent 1px), linear-gradient(90deg, #c9a96e 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(201,169,110,0.08) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="section-eyebrow block mb-4"
        >
          Próximo paso
        </motion.span>

        <motion.h2
          id="cta-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className="text-white mb-6"
          style={{ fontFamily: '"Palatino Linotype", Palatino, "Book Antiqua", serif' }}
        >
          ¿Necesita una estrategia legal concreta para su caso?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
          className="mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ color: 'rgba(255,255,255,0.65)' }}
        >
          Comparta su situación hoy y reciba una lectura profesional orientada a
          proteger valor, reducir riesgo y definir los próximos pasos con claridad.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            href="#contacto"
            onClick={handleConsulta}
            className="btn-gold w-full sm:w-auto justify-center"
          >
            Iniciar diagnóstico
          </a>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-sans text-sm font-medium transition-all duration-200 w-full sm:w-auto"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              minHeight: '44px',
            }}
            aria-label="Hablar por WhatsApp (abre en nueva pestaña)"
          >
            <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
            Hablar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
