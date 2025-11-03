export default function SobreNosotros() {
  return (
    <div className="pt-20 pb-20 bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-r from-[var(--color-secondary)] to-[var(--color-accent)]">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <h1 className="text-5xl md:text-6xl font-bold font-heading text-white">
            Sobre Nosotros
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-[var(--color-light)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-[var(--color-secondary)] leading-relaxed mb-6 text-lg">
              Somos Fractal Arquitectura y lo que nos apasiona es la manifestación de las ideas a través de la arquitectura, el interiorismo y el diseño urbano.
            </p>

            <p className="text-[var(--color-secondary)] leading-relaxed mb-6 text-lg">
              Como profesionales nos hemos desarrollado en diferentes áreas del diseño y la arquitectura por lo cual visualizamos los proyectos de manera holística.
            </p>

            <p className="text-[var(--color-secondary)] leading-relaxed mb-6 text-lg">
              Nuestro enfoque hacia cualquier proyecto es la función sin perder de vista la estética, analizando a detalle las necesidades de los usuarios para que el resultado final esté acorde al 100% con la visión del cliente.
            </p>

            <p className="text-[var(--color-secondary)] leading-relaxed mb-6 text-lg">
              Tenemos experiencia en diseño urbano, arquitectura e interiorismo, hemos participado en proyectos de vivienda a gran escala, proyectos residenciales, comerciales, usos mixtos, oficinas, remodelaciones, cementerios, etc. Analizamos y revisamos la viabilidad de los proyectos desde la fase preliminar; usos de suelo, factibilidades, estudios de mercado, ingenierías que intervendrán en cada proyecto; participamos y coordinamos proyectos sustentables, con energías renovables y con certificación LEED, y evaluamos en conjunto con el equipo financiero e inversionistas los proyectos inmobiliarios.
            </p>

            <p className="text-[var(--color-secondary)] leading-relaxed mb-6 text-lg">
              La toma de decisiones de manera situacional, planificación, fijación de objetivos, análisis, colaboración, negociación, resolución de problemas, pensamiento crítico y comunicación efectiva son básicos para el desarrollo de nuestras actividades.
            </p>

            <p className="text-[var(--color-secondary)] leading-relaxed mb-6 text-lg">
              Somos cofundadores de una empresa de consultoría y desarrollo de proyectos en la cual hemos desarrollado una dinámica funcional en la que ingenierías y arquitectura convergen de manera práctica, funcional y armoniosa generando proyectos integrales.
            </p>

            <p className="text-[var(--color-secondary)] leading-relaxed mb-12 text-lg">
              Conjuntando toda nuestra experiencia nace Fractal Arquitectura, el lugar en donde se manifiestan las ideas.
            </p>
          </div>

          {/* Contact Card */}
          <div className="mt-12 bg-white rounded-lg shadow-lg p-8 border-l-4 border-[var(--color-primary)]">
            <h2 className="text-2xl font-bold font-heading text-[var(--color-secondary)] mb-6">
              Información de Contacto
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 mt-1">
                  <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-[var(--color-secondary)] mb-1">Fundadora</p>
                  <p className="text-[var(--color-secondary)]">Claris Racc</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 mt-1">
                  <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-[var(--color-secondary)] mb-1">Email</p>
                  <a href="mailto:claris.racc@gmail.com" className="text-[var(--color-primary)] hover:underline">
                    claris.racc@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 mt-1">
                  <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-[var(--color-secondary)] mb-1">Teléfono</p>
                  <a href="tel:3312543139" className="text-[var(--color-secondary)] hover:text-[var(--color-primary)]">
                    33 1254 3139
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 mt-1">
                  <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-[var(--color-secondary)] mb-1">Ubicación</p>
                  <p className="text-[var(--color-secondary)]">
                    Calle Siena 1092, Col. Providencia, Guadalajara, Jalisco.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
