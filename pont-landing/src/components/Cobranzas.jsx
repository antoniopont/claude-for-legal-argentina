import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Search, MessageSquare, CheckCircle, Gavel } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]

const ETAPAS = [
  {
    icon: Search,
    num: '01',
    title: 'Análisis',
    desc: 'Analizamos documentación, exigibilidad y prospección, desde una mirada jurídica, contable y financiera.',
  },
  {
    icon: MessageSquare,
    num: '02',
    title: 'Gestión extrajudicial',
    desc: 'Activamos comunicaciones, enviamos intimaciones, generamos una negociación profesional y aplicamos herramientas de presión legítima. Contamos con una alianza estratégica que nos permite reportar deudores al Veraz | Equifax, afectando su Score Crediticio sin recurrir a la vía judicial.',
    highlight: true,
  },
  {
    icon: CheckCircle,
    num: '03',
    title: 'Acuerdo y seguimiento',
    desc: 'Formalizamos compromisos, controlamos vencimientos y monitoreamos el cumplimiento mediante conciliación de pago automática.',
  },
  {
    icon: Gavel,
    num: '04',
    title: 'Judicialización',
    desc: 'Si la instancia extrajudicial no alcanza, escalamos con continuidad jurídica y documental a la instancia judicial.',
  },
]

export default function Cobranzas() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="cobranzas"
      aria-labelledby="cobranzas-title"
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
            Recupero de créditos
          </motion.span>

          <motion.h2
            id="cobranzas-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="mb-5"
          >
            Un proceso de recupero claro, firme y escalable
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="text-muted leading-relaxed"
          >
            Una de nuestras áreas de mayor dominio es la Gestión de Cobranzas, ya
            que contamos con una estructura abocada a cubrir todas las necesidades
            que demanda esta labor, sumando a ello alianzas estratégicas que
            posibilitan mejores resultados.
          </motion.p>
        </div>

        {/* Etapas */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
          role="list"
          aria-label="Etapas del proceso de cobranzas"
        >
          {ETAPAS.map((etapa, i) => {
            const Icon = etapa.icon
            return (
              <motion.article
                key={etapa.num}
                role="listitem"
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: EASE, delay: 0.1 + i * 0.1 }}
                className={`relative rounded-lg p-6 flex flex-col gap-4 transition-all duration-300 ${
                  etapa.highlight
                    ? 'bg-white'
                    : 'bg-white'
                }`}
                style={{
                  border: etapa.highlight
                    ? '1px solid rgba(201,169,110,0.45)'
                    : '1px solid rgba(201,169,110,0.18)',
                  boxShadow: etapa.highlight
                    ? '0 4px 24px rgba(201,169,110,0.12)'
                    : '0 2px 12px rgba(0,0,0,0.04)',
                }}
                aria-label={`Etapa ${etapa.num}: ${etapa.title}`}
              >
                {/* Etapa number */}
                <div className="flex items-center justify-between">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.25)' }}
                    aria-hidden="true"
                  >
                    <Icon size={16} strokeWidth={1.5} style={{ color: '#c9a96e' }} />
                  </div>
                  <span className="font-sans text-xs font-semibold text-muted">
                    Etapa {etapa.num}
                  </span>
                </div>

                <div>
                  <h3 className="text-carbon mb-2 text-base">{etapa.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{etapa.desc}</p>
                </div>

                {/* Highlight badge for Veraz */}
                {etapa.highlight && (
                  <div
                    className="flex items-center gap-2 mt-auto pt-3 border-t"
                    style={{ borderColor: 'rgba(201,169,110,0.2)' }}
                    aria-label="Alianza con Veraz Equifax"
                  >
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: '#c9a96e' }}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-sans font-medium" style={{ color: '#b8945a' }}>
                      Alianza Veraz | Equifax
                    </span>
                  </div>
                )}
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
