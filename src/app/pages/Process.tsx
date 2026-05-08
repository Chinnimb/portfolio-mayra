import { motion } from "motion/react";

const pasos = [
  {
    number: "01",
    title: "Investigación e inspiración",
    description: "Todo empieza por buscar referencias: tendencias, paletas, materiales, lo que está pasando en el mundo de la moda. Armo moodboards para tener un norte visual claro antes de dibujar la primera línea.",
    image: "/images/trabajos/moodboard-outerwear.png",
  },
  {
    number: "02",
    title: "Desarrollo del concepto",
    description: "Con el moodboard como guía, defino la paleta de colores, las siluetas y el espíritu de la colección. Este momento es clave: es donde la idea se vuelve algo concreto.",
    image: "/images/trabajos/moodboard-neutros.png",
  },
  {
    number: "03",
    title: "Exploración textil",
    description: "Los materiales hacen la prenda. Trabajo con telas, texturas y técnicas que respondan al concepto. El bordado, el tejido y el acabado también forman parte de este proceso.",
    image: "/images/trabajos/bordado-floral.png",
  },
  {
    number: "04",
    title: "Ilustración y diseño",
    description: "Boceto las prendas, defino las proporciones y la construcción. La ilustración me ayuda a explorar ideas rápido antes de pasar a la ficha técnica.",
    image: "/images/trabajos/ilustracion-armadura.png",
  },
  {
    number: "05",
    title: "Ficha técnica",
    description: "La ficha técnica es el puente entre el diseño y la producción. Ahí está todo: medidas, materiales, pantones, costuras, detalles. Sin una buena ficha, nada sale bien.",
    image: "/images/trabajos/ficha-remera-estampa.png",
  },
  {
    number: "06",
    title: "Producción y sesión",
    description: "Acompaño el proceso productivo y, si hay sesión de fotos, me encargo de la dirección de arte. Que la prenda se vea bien en imagen es tan importante como que esté bien hecha.",
    image: "/images/trabajos/fitting.png",
  },
];

const valores = [
  {
    title: "Funcionalidad",
    description: "La ropa tiene que funcionar para quien la usa. El diseño bonito que no es cómodo o práctico no tiene sentido.",
  },
  {
    title: "Atención al detalle",
    description: "Los detalles hacen la diferencia. Una costura, un cierre, un acabado: eso es lo que separa algo bien hecho de algo que dura.",
  },
  {
    title: "Proceso consciente",
    description: "Me interesa trabajar con materiales y procesos que tengan impacto positivo. No siempre es fácil, pero siempre vale la pena intentarlo.",
  },
];

export function Process() {
  return (
    <div style={{ background: 'var(--color-cream)' }}>

      {/* Encabezado */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-16"
      >
        <p className="text-[11px] tracking-[0.35em] uppercase opacity-35 mb-4"
          style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
          — Cómo trabajo
        </p>
        <h1
          className="text-6xl md:text-8xl italic m-0 mb-6"
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 400,
            lineHeight: 0.95,
            color: 'var(--color-burgundy)',
          }}
        >
          Proceso de{' '}
          <span style={{ borderBottom: '3px solid var(--color-terracotta)', paddingBottom: '4px' }}>
            Diseño
          </span>
        </h1>
        <p
          className="text-base md:text-lg opacity-55 max-w-2xl"
          style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.8 }}
        >
          Del concepto al producto terminado: así es mi forma de trabajar, paso a paso.
        </p>
      </motion.section>

      {/* Pasos */}
      <section className="max-w-[1400px] mx-auto pb-24">
        {pasos.map((paso, index) => (
          <motion.div
            key={paso.number}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-2 items-center mb-0"
          >
            {/* Imagen */}
            <div
              className={`relative h-[55vh] lg:h-[75vh] overflow-hidden ${
                index % 2 === 0 ? "order-1" : "order-1 lg:order-2"
              }`}
            >
              <img
                src={paso.image}
                alt={paso.title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{ background: 'var(--color-burgundy)' }}
              />
              <div className="absolute top-8 left-8 lg:top-10 lg:left-10">
                <span
                  className="text-7xl md:text-9xl opacity-[0.15] font-light"
                  style={{ fontFamily: 'var(--font-heading)', color: 'white' }}
                >
                  {paso.number}
                </span>
              </div>
            </div>

            {/* Texto */}
            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className={`px-8 lg:px-16 py-12 lg:py-0 ${
                index % 2 === 0 ? "order-2" : "order-2 lg:order-1"
              }`}
            >
              <p className="text-[11px] tracking-[0.3em] uppercase opacity-35 mb-4"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                Paso {paso.number}
              </p>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl mb-6 m-0 italic"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 400,
                  lineHeight: 1.2,
                  color: 'var(--color-burgundy)',
                }}
              >
                {paso.title}
              </h2>
              <p
                className="text-base md:text-lg opacity-60 leading-relaxed max-w-md"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.85 }}
              >
                {paso.description}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </section>

      {/* Filosofía */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-24 md:py-32 relative overflow-hidden"
        style={{ background: 'var(--color-sage)' }}
      >
        <div
          className="absolute right-0 bottom-0 w-[340px] h-[240px] bg-contain bg-no-repeat bg-right-bottom pointer-events-none"
          style={{
            backgroundImage: `url('/images/trabajos/cinta-medir.png')`,
            opacity: 0.2,
            mixBlendMode: 'multiply',
          }}
        />
        <div className="max-w-[900px] mx-auto px-6 lg:px-16 text-center relative z-10">
          <p className="text-[11px] tracking-[0.35em] uppercase opacity-40 mb-6"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
            — Cómo pienso
          </p>
          <p
            className="text-2xl md:text-4xl italic opacity-80 leading-relaxed"
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, lineHeight: 1.6 }}
          >
            "El diseño bien hecho no se explica, se siente. Cuando una prenda te queda bien, te hace sentir bien —eso es lo que busco en cada proyecto."
          </p>
        </div>
      </motion.section>

      {/* Valores */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-16 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-[11px] tracking-[0.35em] uppercase opacity-35 mb-4"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
            — Lo que me importa
          </p>
          <h2
            className="text-4xl md:text-5xl italic m-0"
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 400,
              lineHeight: 1.2,
              color: 'var(--color-burgundy)',
            }}
          >
            Valores de diseño
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {valores.map((v, index) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.7 }}
            >
              <div className="w-8 h-[2px] mb-6" style={{ background: 'var(--color-terracotta)' }} />
              <h3
                className="text-2xl md:text-3xl mb-4 m-0 italic"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 400,
                  color: 'var(--color-burgundy)',
                }}
              >
                {v.title}
              </h3>
              <p
                className="text-base opacity-60 leading-relaxed"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.8 }}
              >
                {v.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
