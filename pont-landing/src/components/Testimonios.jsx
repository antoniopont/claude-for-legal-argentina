import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]

const TESTIMONIOS = [
  {
    text: 'Desde el primer análisis nos dieron claridad. Pudimos decidir rápido y sin esa incertidumbre que suele haber en estos temas. Realmente se nota la diferencia en cómo encaran las cosas.',
    client: 'Cliente corporativo',
    sector: 'Servicios',
  },
  {
    text: 'Fueron al punto desde el primer momento. Sin vueltas, con una estrategia clara y bien pensada. Se nota el nivel técnico en cada recomendación. Era justo lo que estábamos buscando.',
    client: 'Cliente PyME',
    sector: 'Comercio',
  },
  {
    text: 'Nos explicaron todo de forma simple, incluso cuestiones que eran bastante complejas. Siempre supimos dónde estábamos parados, y eso nos dio mucha tranquilidad.',
    client: 'Cliente particular',
    sector: 'Patrimonio',
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 de 5 estrellas" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={13}
          fill="#c9a96e"
          strokeWidth={0}
          style={{ color: '#c9a96e' }}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

export default function Testimonios() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="testimonios"
      aria-labelledby="testimonios-title"
      className="py-20 md:py-28 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={ref} className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-eyebrow block mb-4"
          >
            Percepción de valor
          </motion.span>

          <motion.h2
            id="testimonios-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          >
            Lo que destacan quienes confían en nosotros
          </motion.h2>
        </div>

        {/* Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          role="list"
          aria-label="Testimonios de clientes"
        >
          {TESTIMONIOS.map((t, i) => (
            <motion.article
              key={i}
              role="listitem"
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.12 }}
              className="flex flex-col gap-5 rounded-lg p-6 bg-cream"
              style={{ border: '1px solid rgba(201,169,110,0.18)' }}
              aria-label={`Testimonio de ${t.client}, sector ${t.sector}`}
            >
              <Stars />

              <blockquote>
                <p className="text-carbon leading-relaxed text-sm sm:text-base">
                  "{t.text}"
                </p>
              </blockquote>

              <footer className="mt-auto flex items-center gap-3 pt-4" style={{ borderTop: '1px solid rgba(201,169,110,0.15)' }}>
                {/* Avatar */}
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-serif font-medium"
                  style={{ background: 'rgba(201,169,110,0.12)', color: '#c9a96e' }}
                  aria-hidden="true"
                >
                  {t.client.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs font-sans font-medium text-carbon">{t.client}</p>
                  <p className="text-xs font-sans text-muted">{t.sector}</p>
                </div>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
