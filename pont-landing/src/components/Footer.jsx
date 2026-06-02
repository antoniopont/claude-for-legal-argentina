export default function Footer() {
  return (
    <footer
      className="py-10"
      style={{
        background: '#1a1a1a',
        borderTop: '1px solid rgba(201,169,110,0.15)',
      }}
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2"
            aria-label="Pont Estudio Jurídico - volver al inicio"
          >
            <span
              className="font-serif font-medium text-lg tracking-wide"
              style={{ color: 'rgba(255,255,255,0.9)' }}
            >
              PONT
            </span>
            <span
              className="text-[9px] font-sans uppercase tracking-[0.18em] border-l pl-2"
              style={{ borderColor: 'rgba(201,169,110,0.3)', color: 'rgba(255,255,255,0.4)' }}
            >
              Estudio Jurídico
            </span>
          </a>

          {/* Legal links */}
          <nav aria-label="Links legales">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2" role="list">
              {[
                { label: 'Términos y condiciones', href: '#' },
                { label: 'Privacidad', href: '#' },
                { label: 'Registro de marca', href: '#' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs font-sans transition-colors duration-150"
                    style={{ color: 'rgba(255,255,255,0.35)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#c9a96e' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.35)' }}
                    onFocus={(e) => { e.currentTarget.style.color = '#c9a96e' }}
                    onBlur={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.35)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Copyright */}
          <p
            className="text-xs font-sans"
            style={{ color: 'rgba(255,255,255,0.3)' }}
          >
            © 2025 Pont
          </p>
        </div>
      </div>
    </footer>
  )
}
