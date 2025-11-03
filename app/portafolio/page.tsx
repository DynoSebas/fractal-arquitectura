"use client";

import { useState } from "react";
import Image from "next/image";

interface Project {
  id: number;
  title: string;
  category: "Industrial" | "Comercial" | "Conceptual";
  description: string;
  image?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Proyecto de Bodegas para Renta "El Salto"',
    category: "Industrial",
    description:
      "Diseño Urbano e Ingenierías Urbanas, incluyendo movimiento de tierras.",
    image: "/portafolio/el-salto.jpg",
  },
  {
    id: 2,
    title: 'Proyecto de Bodegas "Silver Industrial y CLO"',
    category: "Industrial",
    description:
      "Diseño Urbano, Ingenierías Urbanas y Diseño Arquitectónico.",
    image: "/portafolio/silver-industrial.jpg",
  },
  {
    id: 3,
    title: 'Heladería "Danny Yo"',
    category: "Comercial",
    description:
      "Proyecto y remodelación de locales en distintos centros comerciales.",
    image: "/portafolio/danny-yo.jpg",
  },
  {
    id: 4,
    title: 'Heladería "Taraska"',
    category: "Comercial",
    description: "Proyecto y remodelación de local comercial.",
    image: "/portafolio/taraska.jpg",
  },
  {
    id: 5,
    title: 'Diseño Conceptual "Aeroplaza"',
    category: "Conceptual",
    description:
      "Planeación de locales comerciales, hotel y oficinas.",
    image: "/portafolio/aeroplaza.jpg",
  },
  {
    id: 6,
    title: 'Proyecto Ejecutivo "Punto Cima"',
    category: "Comercial",
    description: "Proyecto ejecutivo de locales comerciales.",
    image: "/portafolio/punto-cima.jpg",
  },
  {
    id: 7,
    title: 'Diseño Conceptual "Rancho El Pachon"',
    category: "Conceptual",
    description:
      "Proyecto conceptual arquitectónico, planeación y análisis.",
    image: "/portafolio/rancho-el-pachon.jpg",
  },
];

export default function Portafolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  const categories = ["Todos", "Industrial", "Comercial", "Conceptual"];
  const filteredProjects = selectedCategory === "Todos" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Industrial":
        return "bg-[var(--color-secondary)]";
      case "Comercial":
        return "bg-[var(--color-primary)]";
      case "Conceptual":
        return "bg-[var(--color-accent)]";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="pt-0 bg-white min-h-screen">
      {/* Hero Header */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center bg-gradient-to-br from-[var(--color-secondary)] via-[var(--color-secondary)] to-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight leading-tight"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
          >
            PORTAFOLIO
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Proyectos que reflejan nuestra pasión por la arquitectura y el diseño
          </p>
        </div>
      </section>

      {/* Filtros */}
      <section className="py-12 bg-white border-b border-gray-100 sticky top-24 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 text-sm font-medium tracking-wide uppercase transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-[var(--color-secondary)] text-white"
                    : "bg-gray-100 text-[var(--color-secondary)] hover:bg-gray-200"
                }`}
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid de Proyectos */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group cursor-pointer"
              >
                {/* Imagen del proyecto */}
                <div className="relative h-[400px] bg-gray-100 mb-6 overflow-hidden group-hover:shadow-xl transition-shadow duration-300">
                  {project.image ? (
                    <>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      {/* Overlay sutil en hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </>
                  ) : (
                    <>
                      {/* Placeholder si no hay imagen */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-secondary)]/20 to-[var(--color-accent)]/20 group-hover:from-[var(--color-secondary)]/30 group-hover:to-[var(--color-accent)]/30 transition-all duration-500"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg
                          className="w-24 h-24 text-[var(--color-secondary)]/20 group-hover:text-[var(--color-secondary)]/30 transition-colors duration-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1}
                            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                          />
                        </svg>
                      </div>
                    </>
                  )}

                  {/* Categoría badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span
                      className={`px-4 py-2 text-xs font-semibold text-white tracking-wide uppercase ${getCategoryColor(
                        project.category
                      )}`}
                      style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
                    >
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Información del proyecto */}
                <div>
                  <h3 
                    className="text-2xl font-bold text-[var(--color-secondary)] mb-3 group-hover:text-[var(--color-primary)] transition-colors duration-300"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 700 }}
                  >
                    {project.title}
                  </h3>

                  <p className="text-[var(--color-secondary)]/70 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-[var(--color-secondary)]/60">No hay proyectos en esta categoría.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 
            className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
          >
            ¿Tienes un proyecto en mente?
          </h2>
          
          <p className="text-lg text-[var(--color-secondary)]/80 mb-8 leading-relaxed">
            Contáctanos y trabajemos juntos para hacer realidad tu visión.
          </p>
          
          <a
            href="/contactanos"
            className="inline-block px-12 py-4 bg-[var(--color-secondary)] text-white font-semibold tracking-wide uppercase hover:bg-[var(--color-secondary)]/90 transition-all duration-300"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
          >
            Contáctanos
          </a>
        </div>
      </section>
    </div>
  );
}
