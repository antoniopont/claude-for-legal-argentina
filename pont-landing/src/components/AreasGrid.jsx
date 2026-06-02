import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Scale, Gavel, Handshake, Heart, Building2, ShieldCheck } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]

const AREAS = [
  {
    icon: Scale,
    title: 'Cobranzas',
    desc: 'Recupero integral con enfoque jurídico-comercial para aumentar la cobrabilidad sin deteriorar relaciones estratégicas. Alianza con Veraz | Equifax.',
    featured: true,
  },
  {
    icon: Gavel,
    title: 'Litigios',
    desc: 'Representación y defensa en conflictos judiciales y extrajudiciales. Táctica procesal enfocada en resultado y control de riesgo en todos los fueros.',
  },
  {
    icon: Handshake,
    title: 'Negociaciones',
    desc: 'Acuerdos sólidos con criterios objetivos, cláusulas de protección y mecanismos de cumplimiento para dar previsibilidad al negocio.',
  },
  {
    icon: Heart,
    title: 'Sucesiones',
    desc: 'Procesos sucesorios con sensibilidad familiar y estrategia patrimonial para evitar conflictos, demoras y pérdida de valor de los activos.',
  },
  {
    icon: Building2,
    title: 'Plan patrimonial',
    desc: 'Estructuramos la transmisión de activos con soluciones legales defendibles que minimizan contingencias fiscales y costos futuros.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance',
    desc: 'Auditamos procesos y construimos protocolos con trazabilidad para anticipar exposición regulatoria y blindar decisiones críticas de la organización.',
  },
]

function AreaCard({ area, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = area.icon

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay: (index % 3) * 0.1 }}
      className={`card group flex flex-col gap-4 ${area.featured ? 'lg:col-span-1' : ''}`}
      aria-label={`Área de práctica: ${area.title}`}
    >
      {/* Icon */}
      <div
        className="w-10 h-10 flex items-center justify-center rounded-lg transition-colors duration-300"
        style={{ background: 'rgba(201,169,110,0.08)', border: '1px solid rgba(201,169,110,0.2)' }}
        aria-hidden="true"
      >
        <Icon
          size={18}
          strokeWidth={1.5}
          className="transition-colors duration-300"
          style={{ color: '#c9a96e' }}
        />
      </div>

      <div className="flex-1">
        <h3 className="text-carbon mb-2">{area.title}</h3>
        <p className="text-sm text-muted leading-relaxed">{area.desc}</p>
      </div>

      {/* Ver más link */}
      <div className="pt-2">
        <a
          href="#contacto"
          onClick={(e) => { e.preventDefault(); document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' }) }}
          className="inline-flex items-center gap-1.5 text-xs font-sans font-medium transition-colors duration-200"
          style={{ color: '#c9a96e' }}
          aria-label={`Ver más sobre ${area.title}`}
        >
          Ver más
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 6h7M6.5 3.5L9 6l-2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </motion.article>
  )
}

export default function AreasGrid() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="areas" aria-labelledby="areas-title" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={ref} className="max-w-2xl mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="section-eyebrow block mb-4"
          >
            Áreas de práctica
          </motion.span>

          <motion.h2
            id="areas-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="mb-4"
          >
            No improvisamos, hacemos lo que sabemos.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="text-muted leading-relaxed"
          >
            Cada práctica responde a una necesidad real de nuestros clientes, con
            enfoque en resultado, control de riesgo y previsibilidad jurídica.
          </motion.p>
        </div>

        {/* Bento grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
          role="list"
          aria-label="Áreas de práctica legal"
        >
          {AREAS.map((area, i) => (
            <div key={area.title} role="listitem">
              <AreaCard area={area} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
