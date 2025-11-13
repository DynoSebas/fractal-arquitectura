import Link from "next/link";

export default function Home() {
  return (
    <div className="pt-0">
      {/* Hero Section - Estilo minimalista con fondo oscuro */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[var(--color-secondary)] via-[var(--color-primary)]/70 to-black overflow-hidden">
        {/* Imagen de fondo arquitectónica */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 tracking-tight leading-tight"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
          >
            MANIFESTANDO IDEAS A TRAVÉS DE LA ARQUITECTURA
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Diseño, planeación y desarrollo urbano con enfoque humano y sostenible.
          </p>
          
          <Link
            href="/portafolio"
            className="inline-block px-12 py-4 bg-[var(--color-primary)] text-white font-semibold tracking-wide uppercase hover:bg-[var(--color-primary)]/85 transition-all duration-300 shadow-lg shadow-[var(--color-primary)]/30"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
          >
            Ver Portafolio
          </Link>
        </div>
      </section>

      {/* Sección: Somos un socio estratégico */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Columna izquierda - Imagen */}
            <div className="relative h-[600px] bg-gray-100">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-secondary)]/10 to-[var(--color-accent)]/10"></div>
            </div>
            
            {/* Columna derecha - Texto */}
            <div>
              <h2 
                className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
              >
                <span className="relative inline-block">
                  <span className="absolute inset-x-0 -bottom-2 h-2 bg-[var(--color-primary)]/30 rounded-full"></span>
                  <span className="relative">Somos un socio estratégico</span>
                </span>
                <br />
                que une diseño y funcionalidad
              </h2>
              
              <p className="text-lg text-[var(--color-secondary)]/80 mb-8 leading-relaxed">
                Pensamos distinto, diseñamos con intención y proponemos soluciones que no temen salirse del molde.
              </p>
              
              <Link
                href="/sobre-nosotros"
                className="inline-block px-8 py-4 bg-[var(--color-primary)] text-white font-semibold tracking-wide uppercase hover:bg-[var(--color-primary)]/85 transition-all duration-300 shadow-md shadow-[var(--color-primary)]/25"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
              >
                Quiero saber más
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Aportamos valor desde el origen */}
      <section className="py-32 bg-gradient-to-br from-[var(--color-secondary)] via-[var(--color-primary)]/75 to-[var(--color-secondary)] text-white relative overflow-hidden">
        {/* Elemento decorativo sutil */}
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-[var(--color-accent)]/10"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 mb-16">
            {/* Columna izquierda */}
            <div>
              <h2 
                className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
              >
                Servicios
                <br />
                <span className="text-[var(--color-light)]">Aportamos valor desde el origen</span>
              </h2>
              
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                Diseñar para gustar es fácil. Diseñar para que funcione, eso es Fractal.
              </p>
              
              <Link
                href="/contactanos"
                className="inline-block px-8 py-4 bg-[var(--color-primary)] text-white font-semibold tracking-wide uppercase hover:bg-[var(--color-primary)]/85 transition-all duration-300"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
              >
                Quiero saber más
              </Link>
            </div>
            
            {/* Columna derecha - Lista de servicios */}
            <div className="space-y-6">
              {[
                "(01) Planeamos con visión de negocio",
                "(02) Diseñamos con intención y carácter",
                "(03) Ejecutamos con precisión técnica",
                "(04) Coordinamos proyectos integrales",
                "(05) Evaluamos viabilidad y factibilidades",
                "(06) Integramos ingenierías y arquitectura",
                "(07) Desarrollamos proyectos sustentables"
              ].map((service, idx) => (
                <div key={idx} className="text-lg text-white/90 flex items-center gap-3" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                  <span className="inline-flex h-1.5 w-8 rounded-full bg-[var(--color-primary)]"></span>
                  {service}
                </div>
              ))}
            </div>
          </div>
          
          {/* Estadísticas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-white/20">
            <div>
              <div className="text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>+200K</div>
              <div className="text-white/70 text-sm uppercase tracking-wide">m² construidos</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>150K</div>
              <div className="text-white/70 text-sm uppercase tracking-wide">m² en construcción</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>07</div>
              <div className="text-white/70 text-sm uppercase tracking-wide">años de experiencia</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>+50</div>
              <div className="text-white/70 text-sm uppercase tracking-wide">proyectos completados</div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Dominamos la vivienda vertical */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-16">
            <h2 
              className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
            >
              Dominamos la arquitectura integral, <span className="text-[var(--color-primary)]">sin limitarnos a ella</span>
            </h2>
            
            <p className="text-lg text-[var(--color-secondary)]/80 max-w-3xl leading-relaxed">
              Nuestra experiencia abarca desde proyectos residenciales y comerciales hasta desarrollos urbanos complejos, siempre con un enfoque holístico que integra diseño, funcionalidad y sostenibilidad.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2].map((idx) => (
              <div key={idx} className="relative h-[500px] bg-gray-100 group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                    Proyecto {idx}
                  </h3>
                  <p className="text-white/90">Ver detalles del proyecto</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link
              href="/portafolio"
              className="inline-block px-8 py-4 border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold tracking-wide uppercase hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
              style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
            >
              Ver todos los proyectos
            </Link>
          </div>
        </div>
      </section>

      {/* Sección: En Fractal no hay espacio para lo genérico */}
      <section className="py-32 bg-gradient-to-br from-[var(--color-secondary)] via-[var(--color-primary)]/70 to-[var(--color-secondary)] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-[var(--color-secondary)]/80"></div>
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <h2 
            className="text-5xl md:text-7xl font-bold mb-8 leading-tight"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
          >
            EN FRACTAL NO HAY ESPACIO PARA LO GENÉRICO.
          </h2>
          
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Acompañamos a desarrolladores que buscan crear proyectos con visión, carácter y rentabilidad. Diseñamos con carácter, ejecutamos con visión.
          </p>
        </div>
      </section>

      {/* Sección: Creemos en desarrollos viables */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Columna izquierda */}
            <div>
              <h2 
                className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
              >
                Creemos en desarrollos viables, sólidos y con identidad
              </h2>
              
              <p className="text-lg text-[var(--color-secondary)]/80 mb-12 leading-relaxed">
                Cada proyecto que desarrollamos responde a una mirada crítica, propositiva y decidida.
              </p>
              
              <Link
                href="/contactanos"
                className="inline-block px-8 py-4 bg-[var(--color-primary)] text-white font-semibold tracking-wide uppercase hover:bg-[var(--color-primary)]/85 transition-all duration-300"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
              >
                Contáctanos
              </Link>
            </div>
            
            {/* Columna derecha - Imagen y contacto */}
            <div className="space-y-8">
              <div className="relative h-[400px] bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/20 to-[var(--color-secondary)]/20"></div>
              </div>
              
              <div className="border-t border-gray-200 pt-8">
                <div className="text-sm uppercase tracking-wider text-[var(--color-secondary)]/60 mb-4" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                  Información
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-semibold text-[var(--color-secondary)] mb-1" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                      Claris Racc
                    </div>
                    <div className="text-sm text-[var(--color-secondary)]/70">
                      Fundadora y Directora
                    </div>
                  </div>
                  <div>
                    <a href="mailto:claris.racc@gmail.com" className="text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors">
                      claris.racc@gmail.com
                    </a>
                  </div>
                  <div>
                    <a href="tel:3312543139" className="text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors">
                      33 1254 3139
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
