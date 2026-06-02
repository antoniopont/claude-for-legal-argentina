import { Suspense, lazy } from 'react'

// Lazy-load Spline to avoid SSR issues and reduce initial bundle size
const Spline = lazy(() => import('@splinetool/react-spline'))

// ─────────────────────────────────────────────────────────────────────────────
// PARA ACTIVAR LA ESCENA 3D:
// 1. Exportá tu escena en Spline (spline.design) → Share → "Get Embed Link"
// 2. Copiá la URL del formato:
//    https://prod.spline.design/TU_SCENE_ID/scene.splinecode
// 3. Reemplazá el valor de SPLINE_SCENE_URL abajo con esa URL.
// ─────────────────────────────────────────────────────────────────────────────
const SPLINE_SCENE_URL = null
// Ejemplo: const SPLINE_SCENE_URL = 'https://prod.spline.design/abc123xyz/scene.splinecode'

function SplinePlaceholder() {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center rounded-xl"
      style={{
        background: 'linear-gradient(135deg, #faf9f7 0%, #f5f2ed 50%, #faf9f7 100%)',
        border: '1px solid rgba(201,169,110,0.2)',
      }}
      aria-label="Escena 3D interactiva — pendiente de configuración"
      role="img"
    >
      {/* Animated geometric placeholder */}
      <div className="relative w-48 h-48">
        {/* Outer ring */}
        <div
          className="absolute inset-0 rounded-full border animate-spin"
          style={{
            borderColor: 'transparent',
            borderTopColor: 'rgba(201,169,110,0.4)',
            borderRightColor: 'rgba(201,169,110,0.15)',
            animationDuration: '8s',
          }}
        />
        {/* Middle ring */}
        <div
          className="absolute inset-6 rounded-full border animate-spin"
          style={{
            borderColor: 'transparent',
            borderBottomColor: 'rgba(201,169,110,0.5)',
            borderLeftColor: 'rgba(201,169,110,0.2)',
            animationDuration: '5s',
            animationDirection: 'reverse',
          }}
        />
        {/* Inner dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.3)' }}
          >
            <span className="font-serif text-lg font-medium" style={{ color: '#c9a96e' }}>P</span>
          </div>
        </div>
      </div>
      <p className="mt-6 text-xs font-sans text-muted text-center max-w-[180px] leading-relaxed">
        Escena 3D Spline — configurar URL en{' '}
        <code className="text-gold text-[11px]">Hero3D.jsx</code>
      </p>
    </div>
  )
}

export default function Hero3D() {
  if (!SPLINE_SCENE_URL) {
    return <SplinePlaceholder />
  }

  return (
    <Suspense fallback={<SplinePlaceholder />}>
      <Spline
        scene={SPLINE_SCENE_URL}
        className="w-full h-full"
        style={{ borderRadius: '12px' }}
      />
    </Suspense>
  )
}
