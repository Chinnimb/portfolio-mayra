import { motion } from "motion/react";
import { Link } from "react-router";

const HERO_ILUSTRACION = "/images/hero/ilustracion-moda.png";

const featuredProjects = [
  {
    id: "direccion-arte",
    title: "Dirección de Arte",
    category: "Dirección de Arte",
    year: "2024",
    image: "/images/trabajos/sesion-editorial.png",
    description: "Producción editorial de principio a fin. Coordinación de sesión de fotos, estilismo y retoque.",
  },
  {
    id: "coleccion-masculina",
    title: "Colección Masculina",
    category: "Diseño de Colección",
    year: "2024",
    image: "/images/trabajos/lookbook-masculino.png",
    description: "Desarrollo de colección masculina: desde el concepto hasta el lookbook final.",
  },
  {
    id: "moodboards",
    title: "Investigación de Tendencias",
    category: "Investigación",
    year: "2025",
    image: "/images/trabajos/moodboard-neutros.png",
    description: "Moodboards y análisis de tendencias para orientar las decisiones de diseño de colección.",
  },
];

export function Home() {
  return (
    <div style={{ background: 'var(--color-cream)' }}>

      {/* HERO */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Ilustración de fondo */}
        <div
          className="absolute inset-0 bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${HERO_ILUSTRACION}')`,
            backgroundSize: 'cover',
            opacity: 0.18,
            mixBlendMode: 'multiply',
          }}
        />

        {/* Líneas decorativas */}
        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: 'var(--color-terracotta)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ background: 'var(--color-terracotta)' }} />

        {/* Lateral izq */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
          <div className="w-px h-20 bg-black/15" />
          <p className="text-[10px] tracking-[0.3em] uppercase opacity-30 [writing-mode:vertical-rl]"
            style={{ fontFamily: 'var(--font-body)' }}>
            Diseño de Indumentaria
          </p>
          <div className="w-px h-20 bg-black/15" />
        </div>

        {/* Centro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="relative z-10 text-center px-6 max-w-5xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-[11px] uppercase mb-10 tracking-[0.35em]"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
          >
            Portfolio — Buenos Aires, 2025
          </motion.p>

          <motion.div
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="mb-8"
          >
            <h1
              className="italic leading-none mb-0"
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 400,
                color: 'var(--color-burgundy)',
                fontSize: 'clamp(72px, 14vw, 170px)',
                lineHeight: 0.9,
              }}
            >
              Mayra
            </h1>
            <h1
              className="italic leading-none"
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 400,
                color: 'var(--color-burgundy)',
                fontSize: 'clamp(72px, 14vw, 170px)',
                lineHeight: 0.9,
              }}
            >
              Chinni
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="text-sm md:text-base tracking-[0.2em] uppercase mb-8 opacity-60"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
          >
            Diseñadora de Indumentaria · U.B.A
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="text-lg md:text-2xl max-w-2xl mx-auto italic leading-relaxed"
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 400,
              lineHeight: 1.7,
              color: 'var(--color-burgundy)',
              opacity: 0.65,
            }}
          >
            Me la paso pensando en telas, siluetas y posibilidades.<br />
            <span style={{ color: 'var(--color-terracotta)', fontWeight: 500 }}>Por suerte, eso también es mi trabajo.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-12 flex items-center justify-center gap-5 flex-wrap"
          >
            <Link
              to="/work"
              className="px-10 py-4 text-white hover:opacity-80 transition-all duration-300 text-[11px] tracking-[0.2em] uppercase"
              style={{ background: 'var(--color-burgundy)', fontFamily: 'var(--font-body)', fontWeight: 600 }}
            >
              Ver trabajos →
            </Link>
            <Link
              to="/contact"
              className="px-10 py-4 border hover:opacity-60 transition-all duration-300 text-[11px] tracking-[0.2em] uppercase"
              style={{ borderColor: 'var(--color-burgundy)', fontFamily: 'var(--font-body)', fontWeight: 600 }}
            >
              Contacto
            </Link>
          </motion.div>
        </motion.div>

        {/* Lateral der */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
          <div className="w-px h-20 bg-black/15" />
          <p className="text-[10px] tracking-[0.3em] uppercase opacity-30 [writing-mode:vertical-rl]"
            style={{ fontFamily: 'var(--font-body)' }}>
            Diseño · Arte · Moda
          </p>
          <div className="w-px h-20 bg-black/15" />
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-25">
          <p className="text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-body)' }}>Scroll</p>
          <div className="w-px h-12 bg-black" />
        </div>
      </motion.section>

      {/* PROYECTOS DESTACADOS */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-16 py-24 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 flex items-end justify-between flex-wrap gap-6"
        >
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase opacity-35 mb-3"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
              — Selección
            </p>
            <h2
              className="text-5xl md:text-7xl italic m-0"
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 400,
                lineHeight: 1.05,
                color: 'var(--color-burgundy)',
              }}
            >
              Trabajos{' '}
              <span style={{
                borderBottom: '3px solid var(--color-terracotta)',
                paddingBottom: '2px',
              }}>
                Destacados
              </span>
            </h2>
          </div>
          <Link
            to="/work"
            className="text-[11px] tracking-[0.2em] uppercase opacity-40 hover:opacity-100 transition-all"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 600, color: 'var(--color-terracotta)' }}
          >
            Ver todos →
          </Link>
        </motion.div>

        <div className="space-y-28">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center"
            >
              <div className={index % 2 === 0 ? "md:order-1" : "md:order-2"}>
                <Link to={`/work/${project.id}`} className="group block">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.5 }}
                    className="overflow-hidden relative"
                    style={{
                      boxShadow: index % 2 === 0
                        ? `6px 6px 0px var(--color-sage)`
                        : `6px 6px 0px var(--color-olive)`,
                    }}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </motion.div>
                </Link>
              </div>

              <div className={index % 2 === 0 ? "md:order-2" : "md:order-1"}>
                <p className="text-[11px] tracking-[0.25em] uppercase opacity-35 mb-4"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                  {project.category} — {project.year}
                </p>
                <h3
                  className="text-4xl md:text-5xl mb-5 italic m-0"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 400,
                    lineHeight: 1.1,
                    color: 'var(--color-burgundy)',
                  }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-base opacity-55 mb-8 leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.8 }}
                >
                  {project.description}
                </p>
                <Link
                  to={`/work/${project.id}`}
                  className="inline-block px-8 py-3 border hover:opacity-60 transition-all duration-300 text-[11px] tracking-[0.2em] uppercase"
                  style={{
                    borderColor: 'var(--color-burgundy)',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 600,
                  }}
                >
                  Ver proyecto →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden py-28"
        style={{ background: 'var(--color-burgundy)' }}
      >
        <div
          className="absolute inset-0 opacity-[0.04] bg-cover bg-center grayscale"
          style={{ backgroundImage: `url('${HERO_ILUSTRACION}')` }}
        />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-16 text-center text-white">
          <p className="text-[11px] tracking-[0.4em] uppercase opacity-40 mb-6"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
            — Portfolio completo
          </p>
          <h2
            className="text-5xl md:text-7xl mb-8 italic m-0"
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, lineHeight: 1.1 }}
          >
            Explorá todos<br />
            <span style={{ color: 'var(--color-terracotta)' }}>los proyectos</span>
          </h2>
          <p className="text-base opacity-50 mb-12 max-w-md mx-auto"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.8 }}>
            Indumentaria, dirección de arte, fichas técnicas, moodboards y más.
          </p>
          <Link
            to="/work"
            className="inline-block px-12 py-5 text-[var(--color-burgundy)] hover:opacity-80 transition-all duration-300 text-[11px] tracking-[0.2em] uppercase"
            style={{ background: 'white', fontFamily: 'var(--font-body)', fontWeight: 700 }}
          >
            Ver todos los proyectos →
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
