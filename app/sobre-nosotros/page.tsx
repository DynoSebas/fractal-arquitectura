export default function SobreNosotros() {
  return (
    <div className="pt-0 bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center bg-gradient-to-br from-[var(--color-secondary)] via-[var(--color-primary)]/70 to-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2070')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight leading-tight"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
          >
            SOBRE NOSOTROS
          </h1>
        </div>
      </section>

      {/* Sección Principal - Dos Columnas */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Columna izquierda - Imagen */}
            <div className="relative h-[700px] bg-gray-100">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-secondary)]/10 to-[var(--color-accent)]/10"></div>
            </div>
            
            {/* Columna derecha - Texto */}
            <div className="space-y-8">
              <div>
                <h2 
                  className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] mb-6 leading-tight"
                  style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
                >
                  Somos <span className="text-[var(--color-primary)]">Fractal Arquitectura</span>
                </h2>
                
                <p className="text-lg text-[var(--color-secondary)]/80 leading-relaxed mb-6">
                  Lo que nos apasiona es la manifestación de las ideas a través de la arquitectura, el interiorismo y el diseño urbano.
                </p>
              </div>

              <div>
                <p className="text-lg text-[var(--color-secondary)]/80 leading-relaxed mb-6">
                  Como profesionales nos hemos desarrollado en diferentes áreas del diseño y la arquitectura por lo cual visualizamos los proyectos de manera holística.
                </p>
              </div>

              <div>
                <p className="text-lg text-[var(--color-secondary)]/80 leading-relaxed mb-6">
                  Nuestro enfoque hacia cualquier proyecto es la función sin perder de vista la estética, analizando a detalle las necesidades de los usuarios para que el resultado final esté acorde al 100% con la visión del cliente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Experiencia */}
      <section className="py-32 bg-gray-50 border-y border-[var(--color-primary)]/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 
              className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] mb-12 leading-tight"
              style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
            >
              Nuestra <span className="text-[var(--color-primary)]">Experiencia</span>
            </h2>
            
            <div className="space-y-6 text-lg text-[var(--color-secondary)]/80 leading-relaxed">
              <p>
                Tenemos experiencia en diseño urbano, arquitectura e interiorismo, hemos participado en proyectos de vivienda a gran escala, proyectos residenciales, comerciales, usos mixtos, oficinas, remodelaciones, cementerios, etc.
              </p>
              
              <p>
                Analizamos y revisamos la viabilidad de los proyectos desde la fase preliminar; usos de suelo, factibilidades, estudios de mercado, ingenierías que intervendrán en cada proyecto; participamos y coordinamos proyectos sustentables, con energías renovables y con certificación LEED, y evaluamos en conjunto con el equipo financiero e inversionistas los proyectos inmobiliarios.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Metodología */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 
                className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] mb-8 leading-tight"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
              >
                Metodología de <span className="text-[var(--color-primary)]">Trabajo</span>
              </h2>
              
              <p className="text-lg text-[var(--color-secondary)]/80 leading-relaxed mb-8">
                La toma de decisiones de manera situacional, planificación, fijación de objetivos, análisis, colaboración, negociación, resolución de problemas, pensamiento crítico y comunicación efectiva son básicos para el desarrollo de nuestras actividades.
              </p>
            </div>
            
            <div className="space-y-6">
              {[
                "Diseño urbano y planeación",
                "Arquitectura e interiorismo",
                "Análisis de viabilidad",
                "Coordinación de proyectos sustentables",
                "Integración de ingenierías",
                "Evaluación financiera e inmobiliaria"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-white flex items-center justify-center font-bold text-sm mr-4 rounded" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <p className="text-lg text-[var(--color-secondary)]/80 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Historia */}
      <section className="py-32 bg-gradient-to-br from-[var(--color-secondary)] via-[var(--color-primary)]/70 to-[var(--color-secondary)] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 
              className="text-4xl md:text-5xl font-bold mb-8 leading-tight"
              style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
            >
              Nuestra Historia
            </h2>
            
            <div className="space-y-6 text-lg text-white/90 leading-relaxed">
              <p>
                Somos cofundadores de una empresa de consultoría y desarrollo de proyectos en la cual hemos desarrollado una dinámica funcional en la que ingenierías y arquitectura convergen de manera práctica, funcional y armoniosa generando proyectos integrales.
              </p>
              
              <p>
                Conjuntando toda nuestra experiencia nace Fractal Arquitectura, el lugar en donde se manifiestan las ideas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Contacto */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 
                className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] mb-8 leading-tight"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
              >
                Información de <span className="text-[var(--color-primary)]">Contacto</span>
              </h2>
            </div>
            
            <div className="space-y-8 border-t border-[var(--color-primary)]/20 pt-8">
              <div>
                <div className="text-sm uppercase tracking-wider text-[var(--color-secondary)]/60 mb-4" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                  Fundadora
                </div>
                <div className="text-xl font-semibold text-[var(--color-secondary)] mb-1" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                  Claris Racc
                </div>
              </div>

              <div>
                <div className="text-sm uppercase tracking-wider text-[var(--color-secondary)]/60 mb-4" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                  Email
                </div>
                <a href="mailto:claris.racc@gmail.com" className="text-lg text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors">
                  claris.racc@gmail.com
                </a>
              </div>

              <div>
                <div className="text-sm uppercase tracking-wider text-[var(--color-secondary)]/60 mb-4" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                  Teléfono
                </div>
                <a href="tel:3312543139" className="text-lg text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors">
                  33 1254 3139
                </a>
              </div>

              <div>
                <div className="text-sm uppercase tracking-wider text-[var(--color-secondary)]/60 mb-4" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                  Ubicación
                </div>
                <p className="text-lg text-[var(--color-secondary)]/80">
                  Calle Siena 1092, Col. Providencia,<br />
                  Guadalajara, Jalisco.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
