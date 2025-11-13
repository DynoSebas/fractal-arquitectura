import Link from "next/link";

export default function Footer() {
  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/portafolio", label: "Portafolio" },
    { href: "/sobre-nosotros", label: "Sobre Nosotros" },
    { href: "/contactanos", label: "Contáctanos" },
  ];

  return (
    <footer className="bg-white border-t-4 border-[var(--color-primary)]/50 mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Navegación */}
          <div>
            <div className="text-sm font-medium text-[var(--color-primary)] mb-4 uppercase tracking-wide" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
              Navegación
            </div>
            <nav className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-[var(--color-secondary)]/70 hover:text-[var(--color-primary)] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          
          {/* Contacto */}
          <div>
            <div className="text-sm font-medium text-[var(--color-primary)] mb-4 uppercase tracking-wide" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
              Contacto
            </div>
            <div className="space-y-2 text-sm text-[var(--color-secondary)]/70">
              <a href="mailto:claris.racc@gmail.com" className="block hover:text-[var(--color-primary)] transition-colors">
                claris.racc@gmail.com
              </a>
              <a href="tel:3312543139" className="block hover:text-[var(--color-primary)] transition-colors">
                33 1254 3139
              </a>
            </div>
          </div>
          
          {/* Ubicación */}
          <div>
            <div className="text-sm font-medium text-[var(--color-primary)] mb-4 uppercase tracking-wide" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
              Ubicación
            </div>
            <p className="text-sm text-[var(--color-secondary)]/70">
              Calle Siena 1092,<br />
              Col. Providencia,<br />
              Guadalajara, Jalisco
            </p>
          </div>
        </div>
        
        <div className="border-t border-[var(--color-primary)]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[var(--color-secondary)]/60 text-center md:text-left">
              © COPYRIGHT 2025 FRACTAL ARQUITECTURA. TODOS LOS DERECHOS RESERVADOS.
            </p>
            <p className="text-xs text-[var(--color-secondary)]/50 text-center md:text-right">
              Las imágenes publicadas son exclusivamente de carácter ilustrativo y pueden diferir del producto final.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
