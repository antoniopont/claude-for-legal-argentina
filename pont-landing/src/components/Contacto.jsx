import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MapPin, MessageCircle, Paperclip, Send } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]
const WA_URL = 'https://wa.me/5493794789327'

const ASUNTOS = [
  { value: '', label: 'Seleccionar área...' },
  { value: 'cobranzas', label: 'Cobranzas' },
  { value: 'litigios', label: 'Litigios' },
  { value: 'negociaciones', label: 'Negociaciones' },
  { value: 'sucesiones', label: 'Sucesiones' },
  { value: 'plan-patrimonial', label: 'Plan Patrimonial' },
  { value: 'compliance', label: 'Compliance' },
]

function InputWrapper({ children, label, htmlFor, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-xs font-sans font-medium text-carbon"
      >
        {label}
        {required && <span className="text-gold ml-0.5" aria-hidden="true">*</span>}
        {required && <span className="sr-only"> (requerido)</span>}
      </label>
      {children}
    </div>
  )
}

const inputClass = `
  w-full px-4 py-3 rounded-lg font-sans text-sm text-carbon bg-white
  border transition-all duration-200 outline-none
  focus:ring-2 focus:ring-gold/30
  placeholder:text-muted/60
`.replace(/\s+/g, ' ').trim()

const inputStyle = {
  border: '1px solid rgba(201,169,110,0.25)',
}

const inputFocusStyle = {
  borderColor: '#c9a96e',
}

function FormInput({ id, label, required, ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <InputWrapper label={label} htmlFor={id} required={required}>
      <input
        id={id}
        name={id}
        required={required}
        className={inputClass}
        style={{ ...inputStyle, ...(focused ? inputFocusStyle : {}) }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      />
    </InputWrapper>
  )
}

export default function Contacto() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [fileName, setFileName] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState(null)

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    setFileName(file ? file.name : null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Form submission logic — integrate with backend or form service
    setSubmitted(true)
  }

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span className="section-eyebrow block mb-4">Contacto</span>

            <h2 id="contacto-title" className="mb-4">
              Hablemos de su caso
            </h2>

            <p className="text-muted leading-relaxed mb-10 text-sm sm:text-base">
              Complete el formulario con un resumen de su situación. Analizamos su
              caso y proponemos una estrategia legal accionable, priorizada por
              impacto y urgencia.
            </p>

            {/* Contact details */}
            <address className="not-italic flex flex-col gap-5">
              <a
                href="mailto:consultas@pontyasociados.com.ar"
                className="flex items-start gap-4 group"
                aria-label="Enviar correo a consultas@pontyasociados.com.ar"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.25)' }}
                  aria-hidden="true"
                >
                  <Mail size={16} strokeWidth={1.5} style={{ color: '#c9a96e' }} />
                </div>
                <div>
                  <p className="text-xs font-sans text-muted uppercase tracking-wider mb-0.5">Correo</p>
                  <p className="text-sm font-sans text-carbon group-hover:text-gold transition-colors">
                    consultas@pontyasociados.com.ar
                  </p>
                </div>
              </a>

              <a
                href="tel:+5493794789327"
                className="flex items-start gap-4 group"
                aria-label="Llamar al +54 9 379 478-9327"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.25)' }}
                  aria-hidden="true"
                >
                  <Phone size={16} strokeWidth={1.5} style={{ color: '#c9a96e' }} />
                </div>
                <div>
                  <p className="text-xs font-sans text-muted uppercase tracking-wider mb-0.5">Teléfono</p>
                  <p className="text-sm font-sans text-carbon group-hover:text-gold transition-colors">
                    +54 9 379 478-9327
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.25)' }}
                  aria-hidden="true"
                >
                  <MapPin size={16} strokeWidth={1.5} style={{ color: '#c9a96e' }} />
                </div>
                <div>
                  <p className="text-xs font-sans text-muted uppercase tracking-wider mb-0.5">Ubicación</p>
                  <p className="text-sm font-sans text-carbon">
                    Corrientes, República Argentina
                  </p>
                </div>
              </div>
            </address>

            {/* WhatsApp note */}
            <div
              className="mt-10 rounded-lg p-5"
              style={{ background: 'rgba(201,169,110,0.07)', border: '1px solid rgba(201,169,110,0.2)' }}
              role="note"
            >
              <p className="text-xs text-muted leading-relaxed mb-4">
                Canal más ágil para consultas rápidas y coordinación de reuniones
                previas a la consulta formal.
              </p>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center gap-2 text-xs px-4 py-2.5"
                aria-label="Escribir por WhatsApp (abre en nueva pestaña)"
              >
                <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
                Escribir por WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          >
            {submitted ? (
              <div
                className="h-full min-h-64 flex flex-col items-center justify-center text-center rounded-xl p-10 gap-4"
                style={{ border: '1px solid rgba(201,169,110,0.3)', background: 'rgba(201,169,110,0.04)' }}
                role="status"
                aria-live="polite"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(201,169,110,0.12)', border: '1px solid rgba(201,169,110,0.3)' }}
                  aria-hidden="true"
                >
                  <Send size={22} strokeWidth={1.5} style={{ color: '#c9a96e' }} />
                </div>
                <h3 className="text-carbon">Consulta recibida</h3>
                <p className="text-sm text-muted max-w-xs">
                  Analizaremos su caso y responderemos dentro de las 24 horas hábiles.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
                aria-label="Formulario de contacto"
                noValidate
              >
                <FormInput
                  id="nombre"
                  label="Nombre completo"
                  required
                  type="text"
                  placeholder="Su nombre y apellido"
                  autoComplete="name"
                />

                <FormInput
                  id="email"
                  label="Correo electrónico"
                  required
                  type="email"
                  placeholder="correo@ejemplo.com"
                  autoComplete="email"
                />

                {/* Asunto select */}
                <InputWrapper label="Área de consulta" htmlFor="asunto" required>
                  <div className="relative">
                    <select
                      id="asunto"
                      name="asunto"
                      required
                      className={inputClass + ' appearance-none cursor-pointer'}
                      style={{
                        ...inputStyle,
                        ...(focusedField === 'asunto' ? inputFocusStyle : {}),
                        paddingRight: '2.5rem',
                      }}
                      onFocus={() => setFocusedField('asunto')}
                      onBlur={() => setFocusedField(null)}
                      aria-label="Seleccionar área de consulta"
                    >
                      {ASUNTOS.map((op) => (
                        <option key={op.value} value={op.value} disabled={!op.value}>
                          {op.label}
                        </option>
                      ))}
                    </select>
                    {/* Chevron */}
                    <div
                      className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M3 5.5l4 4 4-4" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </InputWrapper>

                {/* Descripción textarea */}
                <InputWrapper label="Descripción del caso" htmlFor="descripcion" required>
                  <textarea
                    id="descripcion"
                    name="descripcion"
                    required
                    rows={4}
                    placeholder="Describa brevemente su situación, el problema principal y el objetivo que busca resolver..."
                    className={inputClass + ' resize-none'}
                    style={{
                      ...inputStyle,
                      ...(focusedField === 'descripcion' ? inputFocusStyle : {}),
                    }}
                    onFocus={() => setFocusedField('descripcion')}
                    onBlur={() => setFocusedField(null)}
                  />
                </InputWrapper>

                {/* File upload */}
                <InputWrapper label="Documentación (opcional)" htmlFor="documentos">
                  <div>
                    <label
                      htmlFor="documentos"
                      className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 hover:opacity-80"
                      style={{
                        border: '1px dashed rgba(201,169,110,0.4)',
                        background: 'rgba(201,169,110,0.04)',
                      }}
                    >
                      <Paperclip size={16} strokeWidth={1.5} style={{ color: '#c9a96e' }} aria-hidden="true" />
                      <span className="text-sm font-sans text-muted">
                        {fileName ?? 'Adjuntar PDF, Word o imagen'}
                      </span>
                    </label>
                    <input
                      id="documentos"
                      name="documentos"
                      type="file"
                      accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                      className="sr-only"
                      onChange={handleFileChange}
                      aria-describedby="documentos-hint"
                    />
                    <p id="documentos-hint" className="text-xs text-muted mt-1.5">
                      Formatos aceptados: PDF, Word, imágenes. Máximo un archivo.
                    </p>
                  </div>
                </InputWrapper>

                <button
                  type="submit"
                  className="btn-gold w-full mt-2 justify-center text-sm"
                  aria-label="Enviar consulta y solicitar diagnóstico legal"
                >
                  Solicitar diagnóstico legal
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
