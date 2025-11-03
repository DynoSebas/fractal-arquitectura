import Link from "next/link";
import Logo from "@/components/Logo";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-[var(--color-secondary)] via-[var(--color-accent)] to-[var(--color-secondary)]">
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8 flex justify-center">
            <Logo 
              showSubtitle={true}
              className="items-center"
              size="large"
            />
          </div>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Diseño, planeación y desarrollo urbano con enfoque humano y sostenible.
          </p>
          
          <Link
            href="/portafolio"
            className="inline-block px-8 py-4 bg-[var(--color-primary)] text-white font-semibold rounded-lg hover:bg-[var(--color-dark)] transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Ver Portafolio
          </Link>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-light)] to-transparent"></div>
      </section>

      {/* Secondary section - Values */}
      <section className="py-20 bg-[var(--color-light)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-accent)]/20 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-[var(--color-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold font-heading text-[var(--color-secondary)] mb-2">
                Diseño Integral
              </h3>
              <p className="text-[var(--color-secondary)]/80">
                Soluciones arquitectónicas que unen estética y funcionalidad
              </p>
            </div>

            <div className="p-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-primary)]/20 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold font-heading text-[var(--color-secondary)] mb-2">
                Planeación Urbana
              </h3>
              <p className="text-[var(--color-secondary)]/80">
                Análisis y desarrollo de proyectos urbanos sostenibles
              </p>
            </div>

            <div className="p-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-accent)]/20 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-[var(--color-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold font-heading text-[var(--color-secondary)] mb-2">
                Enfoque Humano
              </h3>
              <p className="text-[var(--color-secondary)]/80">
                Proyectos diseñados pensando en las necesidades del usuario
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}