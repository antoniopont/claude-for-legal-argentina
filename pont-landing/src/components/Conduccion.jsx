import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Linkedin, FileText, Quote } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]

export default function Conduccion() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="conduccion"
      aria-labelledby="conduccion-title"
      className="py-20 md:py-28"
      style={{ background: 'linear-gradient(165deg, #faf9f7 0%, #f5f0e8 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Quote + info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <blockquote className="mb-8" aria-label="Cita del director">
              <Quote
                size={28}
                strokeWidth={1}
                className="mb-4"
                style={{ color: '#c9a96e' }}
                aria-hidden="true"
              />
              <p className="font-serif text-xl sm:text-2xl text-carbon leading-relaxed italic">
                "El Derecho exige un ejercicio minucioso, donde cada detalle puede
                incidir en el resultado."
              </p>
            </blockquote>

            <div className="flex items-start gap-4">
              {/* Avatar placeholder */}
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(201,169,110,0.12)', border: '1px solid rgba(201,169,110,0.3)' }}
                aria-hidden="true"
              >
                <span className="font-serif text-xl font-medium" style={{ color: '#c9a96e' }}>B</span>
              </div>
              <div>
                <p className="font-serif text-lg font-medium text-carbon" id="conduccion-title">
                  Benito Antonio Pont
                </p>
                <p className="text-sm font-sans text-muted mt-0.5">
                  Abogado Director · +12 años de práctica
                </p>
              </div>
            </div>
          </motion.div>

          {/* Description + CTAs */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
          >
            <span className="gold-line mb-6" aria-hidden="true" />
            <p className="text-muted leading-relaxed text-base sm:text-lg mb-8">
              Su enfoque metódico, analítico y estratégico permite convertir
              escenarios complejos en hojas de ruta claras, con decisiones
              sustentadas y foco en resultados concretos.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center gap-2"
                aria-label="Ver perfil de LinkedIn de Benito Antonio Pont (abre en nueva pestaña)"
              >
                <Linkedin size={16} strokeWidth={1.5} aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href="#"
                className="btn-outline inline-flex items-center gap-2"
                aria-label="Ver curriculum de Benito Antonio Pont"
              >
                <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
                Curriculum
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
