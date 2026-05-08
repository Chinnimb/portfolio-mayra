import { motion } from "motion/react";
import { Link } from "react-router";
import { useState } from "react";

const projects = [
  {
    id: "direccion-arte",
    title: "Dirección de Arte Editorial",
    category: "Dirección de Arte",
    year: "2024",
    image: "/images/trabajos/sesion-editorial.png",
    descripcion: "Coordinación completa de sesión fotográfica: casting, estilismo, dirección de arte y retoque digital.",
  },
  {
    id: "fitting-produccion",
    title: "Fitting & Producción",
    category: "Dirección de Arte",
    year: "2024",
    image: "/images/trabajos/fitting.png",
    descripcion: "Prueba de prendas, ajustes con el equipo creativo y organización del orden de producción.",
  },
  {
    id: "coleccion-masculina",
    title: "Colección Masculina",
    category: "Diseño de Colección",
    year: "2024",
    image: "/images/trabajos/lookbook-masculino.png",
    descripcion: "Desarrollo de colección masculina: diseño de prendas, selección de materiales, paleta de color y lookbook.",
  },
  {
    id: "ficha-tecnica-remera",
    title: "Desarrollo de Producto — Remera",
    category: "Fichas Técnicas",
    year: "2024",
    image: "/images/trabajos/ficha-remera-estampa.png",
    descripcion: "Ficha técnica completa: descripción de confección, tipo de tela, pantones y detalle de estampa.",
  },
  {
    id: "ficha-tecnica-campera",
    title: "Desarrollo de Producto — Campera",
    category: "Fichas Técnicas",
    year: "2025",
    image: "/images/trabajos/ficha-campera.png",
    descripcion: "Ficha técnica de campera de piel sintética con capucha: costuras, bordados, herrajes y medidas.",
  },
  {
    id: "moodboard-neutros",
    title: "Moodboard — Neutros",
    category: "Investigación",
    year: "2025",
    image: "/images/trabajos/moodboard-neutros.png",
    descripcion: "Investigación de tendencias: paleta de neutros, referencias de silueta y propuesta de materiales para la temporada.",
  },
  {
    id: "moodboard-terracota",
    title: "Moodboard — Terracota",
    category: "Investigación",
    year: "2025",
    image: "/images/trabajos/moodboard-terracota.png",
    descripcion: "Exploración de la paleta terracota para otoño-invierno. Referencias de color, textura y styling.",
  },
  {
    id: "moodboard-metalico",
    title: "Moodboard — Metálico",
    category: "Investigación",
    year: "2025",
    image: "/images/trabajos/moodboard-metalico.png",
    descripcion: "Tendencia metálica: telas iridiscentes, pantones plateados y referencias editoriales de alto impacto.",
  },
  {
    id: "moodboard-verde",
    title: "Moodboard — Verde",
    category: "Investigación",
    year: "2025",
    image: "/images/trabajos/moodboard-verde.png",
    descripcion: "Investigación de la tendencia verde para primavera-verano. Paleta, materiales naturales y referencias de styling.",
  },
  {
    id: "diseno-teatral",
    title: "Diseño Teatral",
    category: "Ilustración",
    year: "2023",
    image: "/images/trabajos/proyecto-teatral.png",
    descripcion: "Diseño de indumentaria para producción teatral: investigación histórica, bocetos técnicos y fichas de confección.",
  },
  {
    id: "ilustracion-moda",
    title: "Ilustración de Moda",
    category: "Ilustración",
    year: "2023",
    image: "/images/trabajos/ilustracion-armadura.png",
    descripcion: "Ilustración técnica y artística. Representación de volumen, texturas y siluetas con detalle constructivo.",
  },
  {
    id: "accesorios",
    title: "Diseño de Accesorios",
    category: "Diseño de Colección",
    year: "2023",
    image: "/images/trabajos/accesorios-bolsos.png",
    descripcion: "Diseño de bolsos y accesorios funcionales: desarrollo de producto, elección de materiales y acabados.",
  },
];

const categories = ["Todos", "Dirección de Arte", "Diseño de Colección", "Fichas Técnicas", "Investigación", "Ilustración"];

export function Work() {
  const [activeFilter, setActiveFilter] = useState("Todos");

  const filtered = activeFilter === "Todos"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="bg-white min-h-screen">

      {/* Encabezado */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-12"
      >
        <p className="text-[11px] tracking-[0.35em] uppercase opacity-40 mb-4"
          style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
          — Portfolio
        </p>
        <h1
          className="text-6xl md:text-8xl lg:text-9xl italic m-0 mb-6"
          style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, lineHeight: 0.95, color: 'var(--color-burgundy)' }}
        >
          Todos los{' '}
          <span style={{ background: 'var(--color-sage)', padding: '0 8px' }}>Trabajos</span>
        </h1>
        <p
          className="text-base md:text-lg opacity-50 max-w-2xl mt-6"
          style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.8 }}
        >
          Diseño de indumentaria, dirección de arte, fichas técnicas, moodboards e ilustración.
        </p>
      </motion.section>

      {/* Filtros */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="max-w-[1400px] mx-auto px-6 lg:px-16 pb-12"
      >
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 text-[11px] tracking-[0.15em] uppercase transition-all duration-300 border-2 ${
                activeFilter === cat
                  ? "bg-[var(--color-burgundy)] text-white border-[var(--color-burgundy)]"
                  : "border-black/20 hover:border-[var(--color-burgundy)] hover:text-[var(--color-burgundy)]"
              }`}
              style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Grilla */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-16 pb-32">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {filtered.map((project, index) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.04 }}
              className="group"
            >
              <Link to={`/work/${project.id}`} className="block">
                <div
                  className="relative overflow-hidden mb-5"
                  style={{
                    boxShadow: index % 3 === 0
                      ? '6px 6px 0px var(--color-sage)'
                      : index % 3 === 1
                      ? '6px 6px 0px var(--color-terracotta)'
                      : '6px 6px 0px #0A0A0A20',
                  }}
                >
                  <motion.img
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.5 }}
                    src={project.image}
                    alt={project.title}
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute inset-0 bg-[var(--color-burgundy)]/0 group-hover:bg-[var(--color-burgundy)]/10 transition-all duration-500" />
                </div>
                <p className="text-[10px] tracking-[0.25em] uppercase opacity-40 mb-1"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                  {project.category} — {project.year}
                </p>
                <h3
                  className="text-xl md:text-2xl italic m-0 mb-2 group-hover:text-[var(--color-terracotta)] transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, lineHeight: 1.2, color: 'var(--color-burgundy)' }}
                >
                  {project.title}
                </h3>
                <p className="text-sm opacity-50 leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.7 }}>
                  {project.descripcion}
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
