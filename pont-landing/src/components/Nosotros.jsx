import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

const METRICS = [
  { value: '350+', label: 'Casos gestionados' },
  { value: '24h', label: 'Primera respuesta' },
  { value: '95%', label: 'Estrategias personalizadas' },
  { value: '12+', label: 'Años de práctica' },
]

function Metric({ value, label, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.1 }}
      className="flex flex-col gap-1 p-6 rounded-lg text-center"
      style={{ border: '1px solid rgba(201,169,110,0.18)' }}
    >
      <span className="font-serif text-3xl sm:text-4xl font-medium text-carbon">{value}</span>
      <span className="text-xs font-sans text-muted uppercase tracking-wider">{label}</span>
    </motion.div>
  )
}

export default function Nosotros() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Text */}
          <div ref={ref}>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="section-eyebrow block mb-4"
            >
              Quiénes somos
            </motion.span>

            <motion.h2
              id="nosotros-title"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
              className="mb-6"
            >
              Asesoramiento jurídico de alto impacto
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            >
              {/* Gold accent line */}
              <span className="gold-line mb-6" aria-hidden="true" />

              <p className="text-muted leading-relaxed text-base sm:text-lg">
                En un mercado donde muchos Estudios Jurídicos ofrecen respuestas
                genéricas, Pont trabaja con arquitectura legal a medida: diagnóstico
                preciso, estrategia sustentable y ejecución enfocada en proteger
                valor, reducir riesgo y acelerar decisiones con seguridad jurídica.
              </p>
            </motion.div>
          </div>

          {/* Metrics grid */}
          <div
            className="grid grid-cols-2 gap-4"
            role="list"
            aria-label="Métricas del estudio"
          >
            {METRICS.map((m, i) => (
              <div key={m.label} role="listitem">
                <Metric value={m.value} label={m.label} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
