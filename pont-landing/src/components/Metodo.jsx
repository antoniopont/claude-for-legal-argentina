import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

const STEPS = [
  {
    num: '01',
    title: 'Diagnóstico',
    desc: 'Identificamos el problema real, documentamos lo relevante y mapeamos el escenario completo antes de proponer acción alguna.',
  },
  {
    num: '02',
    title: 'Evaluación',
    desc: 'Analizamos las acciones posibles determinando sus ventajas, desventajas, costos y probabilidad de éxito en cada alternativa.',
  },
  {
    num: '03',
    title: 'Producción',
    desc: 'Ejecutamos el plan sustentado en argumentos técnicamente sólidos, con control preciso de cada paso del proceso.',
  },
  {
    num: '04',
    title: 'Seguimiento',
    desc: 'Revisamos los resultados y ajustamos la estrategia ante cada variación, manteniendo trazabilidad total del avance.',
  },
]

function TimelineStep({ step, index, total }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const isLast = index === total - 1

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.12 }}
      className="relative flex gap-6"
    >
      {/* Timeline column */}
      <div className="flex flex-col items-center flex-shrink-0">
        {/* Number bubble */}
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center z-10 flex-shrink-0"
          style={{
            background: inView ? 'rgba(201,169,110,0.12)' : 'transparent',
            border: '1px solid rgba(201,169,110,0.4)',
            transition: 'background 0.5s',
          }}
          aria-hidden="true"
        >
          <span className="font-sans text-[11px] font-semibold" style={{ color: '#c9a96e' }}>
            {step.num}
          </span>
        </div>

        {/* Connecting line */}
        {!isLast && (
          <div className="flex-1 flex justify-center mt-2">
            <motion.div
              className="w-px"
              style={{ background: 'rgba(201,169,110,0.25)', minHeight: '40px' }}
              initial={{ scaleY: 0, originY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.12 + 0.3 }}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="pb-10">
        <h3 className="text-carbon mb-2">{step.title}</h3>
        <p className="text-muted text-sm leading-relaxed max-w-md">{step.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Metodo() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.2'],
  })

  // Gold progress line that fills as you scroll through the section
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section
      id="metodo"
      aria-labelledby="metodo-title"
      ref={sectionRef}
      className="py-20 md:py-28 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Header (sticky on desktop) */}
          <div ref={headerRef} className="lg:sticky lg:top-28 lg:self-start">
            <motion.span
              initial={{ opacity: 0 }}
              animate={headerInView ? { opacity: 1 } : {}}
              className="section-eyebrow block mb-4"
            >
              Cómo trabajamos
            </motion.span>

            <motion.h2
              id="metodo-title"
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
              className="mb-5"
            >
              Método de trabajo de alto rendimiento
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
              className="text-muted leading-relaxed text-base"
            >
              Nuestro proceso es claro, previsible y trazable. Cada etapa está
              pensada para aumentar la probabilidad de éxito y reducir la fricción
              operativa.
            </motion.p>

            {/* Scroll-linked progress bar (desktop) */}
            <div
              className="hidden lg:flex mt-10 items-center gap-3"
              aria-hidden="true"
            >
              <div className="relative h-32 w-px bg-gray-100 overflow-hidden rounded-full">
                <motion.div
                  className="absolute top-0 left-0 w-full rounded-full"
                  style={{ height: lineHeight, background: '#c9a96e' }}
                />
              </div>
              <span className="text-xs font-sans text-muted">Progreso</span>
            </div>
          </div>

          {/* Steps */}
          <div role="list" aria-label="Etapas del método de trabajo">
            {STEPS.map((step, i) => (
              <div key={step.num} role="listitem">
                <TimelineStep step={step} index={i} total={STEPS.length} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
