import { motion } from "motion/react";
import { Link } from "react-router";

const experience = [
  { year: "2022 — Presente", role: "Diseñadora de Indumentaria Independiente", company: "Buenos Aires, Argentina" },
  { year: "2020 — 2022", role: "Diseñadora de Producto Textil", company: "Industria de la moda, Argentina" },
  { year: "2018 — 2020", role: "Asistente de Diseño & Dirección de Arte", company: "Buenos Aires" },
];

const habilidades = [
  "Diseño de Indumentaria",
  "Fichas Técnicas",
  "Ilustración de Moda",
  "Dirección de Arte",
  "Investigación de Tendencias",
  "Desarrollo de Colección",
  "Estilismo Editorial",
  "Bordado & Textiles",
];

const herramientas = [
  "Adobe Illustrator",
  "Adobe Photoshop",
  "Patronaje",
  "Construcción de Prendas",
  "Pantone / Colorimetría",
  "Renders Digitales",
];

export function About() {
  return (
    <div style={{ background: 'var(--color-cream)' }}>

      <section className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20"
        >

          {/* Foto */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="sticky top-32"
            >
              <div
                className="overflow-hidden mb-7"
                style={{ boxShadow: '8px 8px 0px var(--color-sage)' }}
              >
                <img
                  src="/images/hero/mayra-portrait.jpg"
                  alt="Mayra Chinni"
                  className="w-full aspect-[3/4] object-cover object-top"
                />
              </div>

              <h1
                className="text-3xl md:text-4xl mb-1 m-0 italic"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 400,
                  lineHeight: 1.2,
                  color: 'var(--color-burgundy)',
                }}
              >
                Mayra Chinni
              </h1>
              <p
                className="text-sm opacity-45 mb-6"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}
              >
                Diseñadora de Indumentaria · Buenos Aires
              </p>
              <Link
                to="/contact"
                className="inline-block px-8 py-3 text-white hover:opacity-75 transition-all duration-300 text-[11px] tracking-[0.2em] uppercase"
                style={{
                  background: 'var(--color-burgundy)',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                }}
              >
                Hablemos →
              </Link>
            </motion.div>
          </div>

          {/* Contenido */}
          <div className="lg:col-span-3 space-y-16">

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <h2
                className="text-[11px] tracking-[0.35em] uppercase opacity-35 mb-6 m-0"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
              >
                Sobre mí
              </h2>
              <div className="space-y-5">
                <p
                  className="text-base md:text-lg leading-relaxed opacity-70"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.85 }}
                >
                  Soy Mayra, diseñadora de indumentaria recibida en la{' '}
                  <span style={{ borderBottom: '2px solid var(--color-terracotta)', paddingBottom: '1px', fontWeight: 500 }}>
                    Universidad de Buenos Aires
                  </span>
                  . Me formé con mucha dedicación y hoy trabajo en lo que siempre me apasionó: diseñar ropa, contar historias a través de la indumentaria y acompañar a marcas en el proceso creativo.
                </p>
                <p
                  className="text-base md:text-lg leading-relaxed opacity-70"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.85 }}
                >
                  Tuve mi propia marca,{' '}
                  <span style={{ fontWeight: 600, color: 'var(--color-terracotta)' }}>Alevin Complementos</span>
                  , donde diseñé accesorios para indumentaria de bebé: baberos, bolsas de maternidad, accesorios funcionales y con identidad propia. Fue una experiencia que me enseñó mucho sobre el proceso completo, desde la idea hasta el producto terminado.
                </p>
                <p
                  className="text-base md:text-lg leading-relaxed opacity-70"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.85 }}
                >
                  Hoy me dedico al diseño de prendas, fichas técnicas, dirección de arte en producciones fotográficas e investigación de tendencias. Me gusta trabajar con equipos creativos y sumarme a proyectos donde el{' '}
                  <span style={{ borderBottom: '2px solid var(--color-terracotta)', paddingBottom: '1px', fontWeight: 500 }}>
                    diseño tenga sentido
                  </span>
                  .
                </p>
              </div>
            </motion.div>

            {/* Foto diploma */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div
                className="overflow-hidden"
                style={{ boxShadow: '8px 8px 0px var(--color-olive)' }}
              >
                <img
                  src="/images/hero/mayra-diploma.png"
                  alt="Recibida en la UBA"
                  className="w-full object-cover"
                />
              </div>
              <p className="text-[11px] tracking-[0.2em] uppercase opacity-35 mt-3 text-center"
                style={{ fontFamily: 'var(--font-body)' }}>
                Recibida — Universidad de Buenos Aires
              </p>
            </motion.div>

            {/* Alevin */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 border-l-4"
              style={{ borderColor: 'var(--color-terracotta)', background: 'var(--color-sage)' }}
            >
              <p className="text-[11px] tracking-[0.3em] uppercase opacity-50 mb-3"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                Proyecto propio
              </p>
              <h3
                className="text-2xl md:text-3xl italic mb-4 m-0"
                style={{ fontFamily: 'var(--font-heading)', fontWeight: 500, color: 'var(--color-burgundy)' }}
              >
                Alevin Complementos
              </h3>
              <p className="text-base opacity-70 leading-relaxed"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.8 }}>
                Mi propia marca de accesorios para bebé: baberos, bolsas de maternidad, complementos con diseño y personalidad. Una experiencia que me permitió estar en todos los roles a la vez —diseñadora, productora, creativa— y aprender el negocio desde adentro.
              </p>
            </motion.div>

            {/* Martina di Trento */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 border-l-4"
              style={{ borderColor: 'var(--color-sage)', background: '#FAF5EC' }}
            >
              <p className="text-[11px] tracking-[0.3em] uppercase opacity-50 mb-3"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                Colaboración
              </p>
              <h3
                className="text-2xl md:text-3xl mb-1 m-0"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-burgundy)' }}
              >
                Martina di Trento
              </h3>
              <a
                href="https://martinaditrento.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] tracking-[0.15em] uppercase opacity-40 hover:opacity-80 transition-opacity mb-4 inline-block"
                style={{ fontFamily: 'var(--font-body)', color: 'var(--color-terracotta)' }}
              >
                martinaditrento.com ↗
              </a>
              <p className="text-base opacity-70 leading-relaxed mt-3"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.8 }}>
                Trabajé con Martina di Trento, marca de indumentaria argentina, en el desarrollo de fichas técnicas, colecciones y producciones editoriales. Un proyecto donde puse en práctica todo el proceso de diseño: desde la investigación de tendencias hasta la sesión de fotos final.
              </p>
              <div className="mt-5 overflow-hidden" style={{ boxShadow: '5px 5px 0px var(--color-sage)' }}>
                <img
                  src="/images/trabajos/sesion-editorial.png"
                  alt="Martina di Trento — Producción editorial"
                  className="w-full object-cover"
                  style={{ maxHeight: '280px', objectPosition: 'top' }}
                />
              </div>
            </motion.div>

            {/* Filosofía */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2
                className="text-[11px] tracking-[0.35em] uppercase opacity-35 mb-6 m-0"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
              >
                Cómo pienso el diseño
              </h2>
              <p
                className="text-xl md:text-2xl italic leading-relaxed opacity-75"
                style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, lineHeight: 1.7 }}
              >
                "Para mí el diseño no empieza en el boceto, empieza en entender a quién va dirigido, qué historia cuenta y cómo lo hace sentir a quien lo usa."
              </p>
            </motion.div>

            {/* Experiencia */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2
                className="text-[11px] tracking-[0.35em] uppercase opacity-35 mb-8 m-0"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
              >
                Experiencia
              </h2>
              <div className="space-y-7">
                {experience.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="grid grid-cols-[1fr_2fr] gap-6 pb-7 border-b border-black/8"
                  >
                    <p className="text-[11px] tracking-[0.12em] uppercase opacity-35 pt-1"
                      style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                      {item.year}
                    </p>
                    <div>
                      <h3
                        className="text-lg md:text-xl m-0 mb-1 italic"
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontWeight: 400,
                          color: 'var(--color-burgundy)',
                        }}
                      >
                        {item.role}
                      </h3>
                      <p className="text-sm opacity-45" style={{ fontFamily: 'var(--font-body)' }}>
                        {item.company}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Habilidades */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2
                className="text-[11px] tracking-[0.35em] uppercase opacity-35 mb-7 m-0"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
              >
                Habilidades
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {habilidades.map((h, i) => (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-[5px] h-[5px] rounded-full flex-shrink-0"
                      style={{ background: 'var(--color-terracotta)' }} />
                    <p className="text-sm opacity-65"
                      style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}>
                      {h}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Herramientas */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2
                className="text-[11px] tracking-[0.35em] uppercase opacity-35 mb-6 m-0"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
              >
                Herramientas
              </h2>
              <div className="flex flex-wrap gap-3">
                {herramientas.map((t) => (
                  <span
                    key={t}
                    className="px-4 py-2 text-sm border"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontWeight: 400,
                      borderColor: 'var(--color-burgundy)',
                      opacity: 0.6,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Franja */}
      <section className="py-16 mt-8" style={{ background: 'var(--color-sage)' }}>
        <div className="max-w-[1200px] mx-auto px-6 lg:px-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { label: "Educación", text: "Diseño de Indumentaria\nUniversidad de Buenos Aires\nBuenos Aires, Argentina" },
            { label: "Proyecto propio", text: "Alevin Complementos\nAccesorios para bebé\nDiseño, producción y gestión" },
            { label: "Áreas de trabajo", text: "Diseño de Indumentaria\nDirección de Arte\nFichas Técnicas & Tendencias" },
          ].map((item) => (
            <div key={item.label}>
              <h3
                className="text-[11px] tracking-[0.35em] uppercase opacity-40 mb-4 m-0"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
              >
                {item.label}
              </h3>
              <p className="text-sm opacity-65 leading-relaxed whitespace-pre-line"
                style={{ fontFamily: 'var(--font-body)', lineHeight: 1.85 }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
