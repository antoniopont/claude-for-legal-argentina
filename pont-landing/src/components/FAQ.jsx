import { useState, useRef, useId } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]

const FAQS = [
  {
    q: '¿Qué información conviene enviar en la primera consulta?',
    a: 'Una descripción breve del problema, los documentos principales disponibles y el objetivo buscado. Con eso realizamos un diagnóstico inicial más preciso y orientado a su situación.',
  },
  {
    q: '¿Qué significa que tienen alianza con Veraz | Equifax?',
    a: 'Contamos con un convenio de colaboración que nos permite intimar por las deudas en mora tardía, previo análisis de la documentación y sin recurrir a la vía judicial. Si el deudor no regulariza la deuda, se registra en el Buró de Crédito y se afecta su Score Crediticio.',
  },
  {
    q: '¿Cómo se define la estrategia para cada caso?',
    a: 'Se evalúan hechos, prueba disponible, riesgos y plazos. Luego se propone un plan de acción con alternativas y recomendación principal, ajustado a los objetivos del cliente.',
  },
  {
    q: '¿Atienden tanto personas como empresas?',
    a: 'Sí. Trabajamos con clientes particulares, profesionales y organizaciones que necesiten proteger o recuperar valor patrimonial, sin distinción de escala.',
  },
  {
    q: '¿Cuál es el tiempo de respuesta?',
    a: 'El objetivo operativo es responder dentro de las 24 horas hábiles, priorizando según la criticidad del asunto informado en la consulta.',
  },
  {
    q: '¿Puedo adjuntar documentación en el formulario?',
    a: 'Sí. Puede adjuntar archivos en formatos habituales (PDF, Word, imágenes) para facilitar una primera lectura técnica del caso antes de la consulta.',
  },
  {
    q: '¿Es posible contactar directamente por WhatsApp?',
    a: 'Sí. El canal de WhatsApp está disponible para consultas rápidas y coordinación inicial. Es el canal más ágil para resolver dudas previas a una consulta formal.',
  },
]

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const answerId = `faq-answer-${id}-${index}`
  const questionId = `faq-question-${id}-${index}`

  return (
    <div
      className="border-b transition-colors duration-200"
      style={{ borderColor: 'rgba(201,169,110,0.18)' }}
    >
      <button
        type="button"
        id={questionId}
        aria-expanded={open}
        aria-controls={answerId}
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
      >
        <span className="font-sans text-sm sm:text-base text-carbon group-hover:text-gold transition-colors duration-150">
          {item.q}
        </span>
        <span
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200"
          style={{
            background: open ? 'rgba(201,169,110,0.15)' : 'transparent',
            border: '1px solid rgba(201,169,110,0.3)',
          }}
          aria-hidden="true"
        >
          {open
            ? <Minus size={13} strokeWidth={2} style={{ color: '#c9a96e' }} />
            : <Plus size={13} strokeWidth={2} style={{ color: '#c9a96e' }} />
          }
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={answerId}
            role="region"
            aria-labelledby={questionId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="text-sm text-muted leading-relaxed pb-5">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Header */}
          <div ref={ref} className="lg:sticky lg:top-28 lg:self-start">
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="section-eyebrow block mb-4"
            >
              Preguntas frecuentes
            </motion.span>

            <motion.h2
              id="faq-title"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
              className="mb-5"
            >
              Respuestas para tomar mejores decisiones
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
              className="text-muted text-sm leading-relaxed"
            >
              Si su consulta no está aquí, puede escribirnos directamente por
              WhatsApp o completar el formulario de contacto.
            </motion.p>
          </div>

          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            role="list"
            aria-label="Preguntas frecuentes"
          >
            {FAQS.map((item, i) => (
              <div key={i} role="listitem">
                <FAQItem item={item} index={i} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
