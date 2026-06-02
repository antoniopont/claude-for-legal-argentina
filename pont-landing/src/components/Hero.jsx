import { motion } from 'framer-motion'
import Hero3D from './Hero3D'

const EASE = [0.16, 1, 0.3, 1]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
})

export default function Hero() {
  const handleConsulta = (e) => {
    e.preventDefault()
    document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
  }
  const handleAreas = (e) => {
    e.preventDefault()
    document.querySelector('#areas')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      aria-label="Presentación principal"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
      style={{ background: 'linear-gradient(165deg, #fefefe 0%, #faf9f7 60%, #f7f4ef 100%)' }}
    >
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(#c9a96e 1px, transparent 1px), linear-gradient(90deg, #c9a96e 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Text column */}
          <div>
            <motion.span
              {...fadeUp(0.1)}
              className="section-eyebrow block mb-5"
            >
              Estrategia legal de alto impacto
            </motion.span>

            <motion.h1 {...fadeUp(0.2)} className="mb-6">
              Protección patrimonial{' '}
              <em className="not-italic" style={{ color: '#c9a96e' }}>inteligente.</em>
            </motion.h1>

            <motion.p
              {...fadeUp(0.3)}
              className="text-muted text-base sm:text-lg leading-relaxed mb-10 max-w-[520px]"
            >
              Diseñamos estrategias jurídicas que combinan análisis profundo, rigor
              técnico y ejecución precisa. Transformamos conflictos complejos en
              resultados concretos.
            </motion.p>

            <motion.div
              {...fadeUp(0.4)}
              className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
            >
              <a
                href="#contacto"
                onClick={handleConsulta}
                className="btn-gold w-full sm:w-auto justify-center text-sm"
              >
                Diagnóstico estratégico
              </a>
              <a
                href="#areas"
                onClick={handleAreas}
                className="btn-outline w-full sm:w-auto justify-center text-sm"
              >
                Áreas de práctica
              </a>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              {...fadeUp(0.55)}
              className="mt-12 flex items-center gap-5 flex-wrap"
            >
              {[
                { value: '350+', label: 'Casos' },
                { value: '12+', label: 'Años' },
                { value: '24h', label: 'Respuesta' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-1.5">
                  <span className="font-serif text-xl font-medium text-carbon">{stat.value}</span>
                  <span className="text-xs font-sans text-muted">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* 3D / visual column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
            className="relative w-full aspect-square max-w-lg mx-auto lg:mx-0"
            aria-hidden="true"
          >
            {/* Gold hairline frame */}
            <div
              className="absolute -inset-2 rounded-xl pointer-events-none"
              style={{ border: '1px solid rgba(201,169,110,0.18)' }}
            />
            <Hero3D />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        aria-hidden="true"
      >
        <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-muted">Explorar</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, #c9a96e, transparent)' }}
        />
      </motion.div>
    </section>
  )
}
