import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Zap, Eye } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]

const ITEMS = [
  {
    icon: Users,
    num: '01',
    title: 'Equipo interdisciplinario',
    desc: 'Trabajamos con un equipo profesional que integra perfiles jurídicos y contables, con experiencia real en conflictos patrimoniales y toma de decisiones complejas.',
  },
  {
    icon: Zap,
    num: '02',
    title: 'Alianzas estratégicas',
    desc: 'Operamos como asociados de Veraz | Equifax, lo que nos permite escalar la gestión, ejercer presión legítima y generar mejores condiciones de negociación.',
  },
  {
    icon: Eye,
    num: '03',
    title: 'Inteligencia de información',
    desc: 'Accedemos a múltiples fuentes de información y recursos OSINT para ubicar deudores, analizar su situación y diseñar estrategias efectivas con alto nivel de precisión.',
  },
]

export default function Diferenciales() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="diferenciales"
      aria-labelledby="diferenciales-title"
      className="py-20 md:py-28 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={ref} className="max-w-2xl mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-eyebrow block mb-4"
          >
            Ventajas
          </motion.span>

          <motion.h2
            id="diferenciales-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          >
            Lo que nos permite marcar la diferencia
          </motion.h2>
        </div>

        {/* Items */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          role="list"
          aria-label="Diferenciales de Pont Estudio Jurídico"
        >
          {ITEMS.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.num}
                role="listitem"
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.12 }}
                className="card group"
                aria-labelledby={`diferencial-title-${i}`}
              >
                {/* Number + icon */}
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center transition-colors duration-300"
                    style={{
                      background: 'rgba(201,169,110,0.08)',
                      border: '1px solid rgba(201,169,110,0.22)',
                    }}
                    aria-hidden="true"
                  >
                    <Icon size={20} strokeWidth={1.5} style={{ color: '#c9a96e' }} />
                  </div>
                  <span
                    className="font-serif text-3xl font-medium leading-none"
                    style={{ color: 'rgba(201,169,110,0.25)' }}
                    aria-hidden="true"
                  >
                    {item.num}
                  </span>
                </div>

                <h3 id={`diferencial-title-${i}`} className="text-carbon mb-3 text-base">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
