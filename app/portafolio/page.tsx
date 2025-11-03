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
  },
  {
    id: 2,
    title: 'Proyecto de Bodegas "Silver Industrial y CLO"',
    category: "Industrial",
    description:
      "Diseño Urbano, Ingenierías Urbanas y Diseño Arquitectónico.",
  },
  {
    id: 3,
    title: 'Heladería "Danny Yo"',
    category: "Comercial",
    description:
      "Proyecto y remodelación de locales en distintos centros comerciales.",
  },
  {
    id: 4,
    title: 'Heladería "Taraska"',
    category: "Comercial",
    description: "Proyecto y remodelación de local comercial.",
  },
  {
    id: 5,
    title: 'Diseño Conceptual "Aeroplaza"',
    category: "Conceptual",
    description:
      "Planeación de locales comerciales, hotel y oficinas.",
  },
  {
    id: 6,
    title: 'Proyecto Ejecutivo "Punto Cima"',
    category: "Comercial",
    description: "Proyecto ejecutivo de locales comerciales.",
  },
  {
    id: 7,
    title: 'Diseño Conceptual "Rancho El Pachon"',
    category: "Conceptual",
    description:
      "Proyecto conceptual arquitectónico, planeación y análisis.",
  },
];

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

export default function Portafolio() {
  return (
    <div className="pt-20 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold font-heading text-[var(--color-secondary)] mb-4">
            Portafolio
          </h1>
          <p className="text-xl text-[var(--color-secondary)]/80 max-w-2xl mx-auto">
            Proyectos que reflejan nuestra pasión por la arquitectura y el diseño
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[var(--color-light)] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Image placeholder */}
              <div className="relative h-64 bg-gradient-to-br from-[var(--color-secondary)]/20 to-[var(--color-accent)]/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="w-24 h-24 text-[var(--color-secondary)]/30"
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
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`px-3 py-1 text-xs font-semibold text-white rounded-full ${getCategoryColor(
                      project.category
                    )}`}
                  >
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-semibold font-heading text-[var(--color-secondary)] mb-3 group-hover:text-[var(--color-primary)] transition-colors">
                  {project.title}
                </h3>

                <p className="text-[var(--color-secondary)]/80 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
