import { motion } from "motion/react";
import { Link, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";

type Project = {
  title: string;
  category: string;
  year: string;
  hero: string;
  rol: string;
  descripcion: string;
  contexto: string;
  habilidades: string[];
  proceso: { paso: string; detalle: string }[];
  herramientas: string[];
  resultado: string;
  extras?: { label: string; value: string }[];
};

const projectData: Record<string, Project> = {
  "direccion-arte": {
    title: "Dirección de Arte Editorial",
    category: "Dirección de Arte",
    year: "2024",
    hero: "/images/trabajos/sesion-editorial.png",
    rol: "Directora de Arte",
    descripcion:
      "Producción editorial integral: desde la concepción del concepto visual hasta la entrega de las imágenes finales. Coordiné casting, estilismo, locación, equipo creativo y retoque digital.",
    contexto:
      "El objetivo era comunicar una estética coherente con la identidad de la marca. Cada decisión —desde la paleta de colores hasta la postura de cada modelo— respondía a un brief creativo definido desde el inicio.",
    habilidades: [
      "Dirección de arte",
      "Briefing creativo",
      "Estilismo",
      "Casting",
      "Coordinación de equipo",
      "Retoque digital",
      "Comunicación visual",
      "Producción fotográfica",
    ],
    proceso: [
      { paso: "Brief y concepto", detalle: "Definición del concepto visual, referencias estéticas y objetivos de comunicación." },
      { paso: "Casting y equipo", detalle: "Selección de modelos, fotógrafe y equipo de maquillaje y peluquería alineados al concepto." },
      { paso: "Locación y set", detalle: "Búsqueda y preparación de locación. Dirección de la luz y ambientación del set." },
      { paso: "Sesión de fotos", detalle: "Dirección en tiempo real: poses, composiciones, cambios de outfit y revisión de tomas." },
      { paso: "Retoque y entrega", detalle: "Selección de imágenes, retoque digital en Photoshop y entrega de material listo para uso." },
    ],
    herramientas: ["Adobe Photoshop", "Adobe Lightroom", "Moodboards digitales"],
    resultado:
      "Set de imágenes editoriales listas para catálogo, redes sociales y material de ventas. Coherencia estética completa entre prendas, modelo, locación y comunicación de marca.",
    extras: [
      { label: "Duración", value: "3 semanas (pre + producción + post)" },
      { label: "Equipo", value: "Fotógrafe, 2 modelos, MUA, estilista" },
    ],
  },

  "fitting-produccion": {
    title: "Fitting & Producción",
    category: "Dirección de Arte",
    year: "2024",
    hero: "/images/trabajos/fitting.png",
    rol: "Responsable de Fitting y Control de Calidad",
    descripcion:
      "Prueba de prendas sobre modelo real, detección de correcciones técnicas y seguimiento del proceso productivo hasta la aprobación final de las muestras.",
    contexto:
      "El fitting es el puente entre el papel y la realidad. Acá es donde se detectan problemas de caída, proporción, construcción o avíos antes de que lleguen a producción en escala.",
    habilidades: [
      "Fitting y ajuste de prendas",
      "Control de calidad",
      "Lectura de patrones",
      "Comunicación con talleres",
      "Tablas de medidas",
      "Progresiones de talle",
      "Seguimiento de muestras",
      "Gestión de producción",
    ],
    proceso: [
      { paso: "Recepción de muestra", detalle: "Revisión de la primera muestra contra la ficha técnica original." },
      { paso: "Prueba en cuerpo", detalle: "Fitting sobre modelo o maniquí. Detección de caída, proporciones, holguras y detalles constructivos." },
      { paso: "Registro de correcciones", detalle: "Anotación de ajustes en ficha: medidas específicas, cambios de tela, avíos o costuras." },
      { paso: "Devolución al taller", detalle: "Comunicación clara de las correcciones con indicaciones técnicas precisas." },
      { paso: "Aprobación final", detalle: "Segunda prueba y validación de la muestra antes de liberar para producción en escala." },
    ],
    herramientas: ["Fichas técnicas", "Tablas de medidas", "Herramientas de costura", "Cinta métrica"],
    resultado:
      "Muestras aprobadas con correcciones implementadas, listas para producción. Reducción de errores en escala y alineación entre diseño original y producto terminado.",
    extras: [
      { label: "Prendas trabajadas", value: "Colección completa temporada 2024" },
      { label: "Marca", value: "Martina di Trento" },
    ],
  },

  "coleccion-masculina": {
    title: "Colección Masculina",
    category: "Diseño de Colección",
    year: "2024",
    hero: "/images/trabajos/lookbook-masculino.png",
    rol: "Diseñadora de Colección",
    descripcion:
      "Desarrollo completo de colección masculina: desde la investigación de tendencias hasta el lookbook final. Incluye concepto, paleta, siluetas, selección de materiales y producción fotográfica.",
    contexto:
      "La colección busca un hombre urbano con identidad propia: prendas con estructura pero sin rigidez, materiales de calidad y una paleta equilibrada entre lo neutro y lo expresivo.",
    habilidades: [
      "Diseño de colección",
      "Investigación de tendencias",
      "Desarrollo de paleta",
      "Selección de materiales",
      "Fichas técnicas",
      "Dirección de lookbook",
      "Identidad de marca",
      "Moda masculina",
    ],
    proceso: [
      { paso: "Investigación", detalle: "Análisis de tendencias de temporada, referentes de moda masculina y definición de ADN del cliente." },
      { paso: "Concepto y moodboard", detalle: "Construcción del universo visual de la colección: paleta, texturas, referencias de silueta." },
      { paso: "Diseño de prendas", detalle: "Bocetos de cada pieza, definición de proporciones, detalles constructivos y avíos." },
      { paso: "Fichas técnicas", detalle: "Elaboración de fichas completas por prenda: medidas, materiales, pantones, costuras." },
      { paso: "Selección de materiales", detalle: "Coordinación con proveedores textiles para telas, forrería y avíos de la colección." },
      { paso: "Lookbook", detalle: "Producción fotográfica del lookbook final: estilismo, casting y dirección de arte." },
    ],
    herramientas: ["Adobe Illustrator", "Adobe Photoshop", "CorelDRAW", "Moodboards"],
    resultado:
      "Colección completa de indumentaria masculina con fichas técnicas, moodboard, paleta de materiales y lookbook final listo para presentación comercial.",
    extras: [
      { label: "Prendas", value: "8 looks completos" },
      { label: "Temporada", value: "Otoño-Invierno 2024" },
    ],
  },

  "ficha-tecnica-remera": {
    title: "Desarrollo de Producto — Remera",
    category: "Fichas Técnicas",
    year: "2024",
    hero: "/images/trabajos/ficha-remera-estampa.png",
    rol: "Diseñadora de Producto / Responsable de Fichas Técnicas",
    descripcion:
      "Ficha técnica completa de remera con estampa: descripción de confección, tipo de tela, pantones de color, indicaciones de estampa y tabla de medidas con progresiones.",
    contexto:
      "Una buena ficha técnica es lo que hace que el diseño se produzca tal como fue pensado. Sin ambigüedades, sin interpretaciones: todo está en el documento.",
    habilidades: [
      "Fichas técnicas de indumentaria",
      "Especificación de confección",
      "Pantones y colorimetría",
      "Diseño de estampas",
      "Tablas de medidas",
      "Progresiones de talle",
      "Comunicación con taller",
      "Control de calidad",
    ],
    proceso: [
      { paso: "Diseño de la prenda", detalle: "Definición de silueta, escote, largo y proporciones generales de la remera." },
      { paso: "Especificación técnica", detalle: "Descripción de costuras, terminaciones, tipo de cuello, mangas y etiquetas." },
      { paso: "Tela y avíos", detalle: "Selección de tela (composición, gramaje), hilo, etiquetas y cualquier accesorio." },
      { paso: "Pantones", detalle: "Definición de colores exactos por pantone para fondo y estampa." },
      { paso: "Diseño de estampa", detalle: "Tamaño, posición, técnica de impresión y registro de la estampa." },
      { paso: "Medidas y progresiones", detalle: "Tabla de medidas por talle con progresiones definidas para cada punto del cuerpo." },
    ],
    herramientas: ["Adobe Illustrator", "Adobe Photoshop", "Pantone Color Guide", "Tablas de tallas"],
    resultado:
      "Ficha técnica completa que permite producción sin consultas adicionales. Documento listo para enviar a taller con cero ambigüedad en la interpretación.",
    extras: [
      { label: "Talles", value: "XS a XL con progresiones" },
      { label: "Técnica de estampa", value: "Serigrafía / transfer digital" },
    ],
  },

  "ficha-tecnica-campera": {
    title: "Desarrollo de Producto — Campera",
    category: "Fichas Técnicas",
    year: "2025",
    hero: "/images/trabajos/ficha-campera.png",
    rol: "Diseñadora de Producto / Responsable de Fichas Técnicas",
    descripcion:
      "Ficha técnica de campera de piel sintética con capucha: especificación de costuras, bordados, herrajes, forrería y medidas. Prenda de mayor complejidad constructiva.",
    contexto:
      "Las prendas de abrigo con múltiples avíos y materiales compuestos exigen fichas mucho más detalladas. Cada herraje, cada costura y cada terminación tiene que estar especificada para que el resultado sea el esperado.",
    habilidades: [
      "Fichas técnicas de outerwear",
      "Especificación de herrajes",
      "Diseño de bordados",
      "Forrería y entretelas",
      "Construcción de camperas",
      "Coordinación de proveedores",
      "Control de calidad",
      "Tablas de medidas",
    ],
    proceso: [
      { paso: "Diseño de la prenda", detalle: "Definición de silueta, largo, tipo de capucha, bolsillos y cierre." },
      { paso: "Materiales principales", detalle: "Especificación de piel sintética: tipo, gramaje, color (pantone) y proveedor." },
      { paso: "Forrería y entretelas", detalle: "Selección de forro interno, entretela de refuerzo y su ubicación en la prenda." },
      { paso: "Herrajes y avíos", detalle: "Detalle de zipper, botones o broches, lazos, ojales y cualquier metal o plástico." },
      { paso: "Bordados", detalle: "Diseño, tamaño, posición y técnica de bordado. Pantones de hilos." },
      { paso: "Medidas y progresiones", detalle: "Tabla completa por punto de medición con progresiones entre talles." },
    ],
    herramientas: ["Adobe Illustrator", "CorelDRAW", "Pantone Color Guide", "Muestrario de herrajes"],
    resultado:
      "Ficha técnica de alta complejidad lista para taller especializado en outerwear. Documento que contempla todos los materiales, avíos y terminaciones sin dejar lugar a dudas.",
    extras: [
      { label: "Tipo de prenda", value: "Campera piel sintética con capucha" },
      { label: "Nivel de complejidad", value: "Alta (múltiples materiales y avíos)" },
    ],
  },

  "moodboards": {
    title: "Investigación de Tendencias",
    category: "Investigación",
    year: "2025",
    hero: "/images/trabajos/moodboard-neutros.png",
    rol: "Investigadora de Tendencias / Diseñadora",
    descripcion:
      "Investigación y análisis de tendencias de temporada a través de moodboards: paletas de color, siluetas, materiales y referencias editoriales para orientar las decisiones de diseño de colección.",
    contexto:
      "Investigar tendencias no es copiar lo que pasa en las pasarelas — es entender por qué pasa y cómo traducirlo al cliente real. Cada moodboard es una síntesis visual de ese análisis.",
    habilidades: [
      "Investigación de tendencias",
      "Análisis de mercado de moda",
      "Curación visual",
      "Moodboarding",
      "Construcción de paletas de color",
      "Selección de materiales",
      "Análisis de siluetas",
      "Presentación de propuestas creativas",
    ],
    proceso: [
      { paso: "Análisis de pasarelas", detalle: "Revisión de colecciones de temporada: tendencias macro, colores, siluetas y materiales destacados." },
      { paso: "Investigación de mercado", detalle: "Análisis del comportamiento del consumidor y adaptación de tendencias al segmento de la marca." },
      { paso: "Curación de referencias", detalle: "Selección de imágenes editoriales, de calle y de producto que representan cada tendencia con precisión." },
      { paso: "Definición de paleta", detalle: "Extracción y definición de la paleta de color de cada tendencia con referencias de pantone." },
      { paso: "Identificación de materiales", detalle: "Reconocimiento de las telas, texturas y acabados asociados a cada tendencia." },
      { paso: "Composición del moodboard", detalle: "Armado de la pieza final con jerarquía visual clara, lista para presentación al equipo de diseño." },
    ],
    herramientas: ["Adobe Photoshop", "Pinterest", "WGSN", "Pantone Color Guide", "Referencias de pasarelas"],
    resultado:
      "Serie de moodboards de tendencias que funcionan como guía visual para el desarrollo de colecciones. Cada moodboard sintetiza una dirección estética clara para el equipo de diseño, compras y comunicación.",
    extras: [
      { label: "Tendencias relevadas", value: "Neutros, Terracota, Metálico, Verde" },
      { label: "Temporadas", value: "OI 2025 / PV 2025" },
    ],
  },

  "moodboard-neutros": {
    title: "Moodboard — Paleta Neutros",
    category: "Investigación de Tendencias",
    year: "2025",
    hero: "/images/trabajos/moodboard-neutros.png",
    rol: "Investigadora de Tendencias / Diseñadora",
    descripcion:
      "Investigación de tendencias centrada en la paleta de neutros para la temporada. Referencias de silueta, materiales, estilismo y colores para orientar las decisiones de diseño.",
    contexto:
      "Los neutros son una de las paletas más trabajadas pero también más difíciles de hacer interesantes. El desafío es encontrar la diferencia en la textura, la silueta y el styling.",
    habilidades: [
      "Investigación de tendencias",
      "Análisis de mercado",
      "Curación de referencias",
      "Construcción de paletas de color",
      "Selección de materiales",
      "Definición de siluetas",
      "Moodboarding",
      "Presentación de propuestas",
    ],
    proceso: [
      { paso: "Análisis de tendencias", detalle: "Revisión de pasarelas, publicaciones especializadas y comportamiento del consumidor." },
      { paso: "Identificación de la paleta", detalle: "Selección de tonos neutros con potencial comercial para la temporada." },
      { paso: "Referencias de silueta", detalle: "Curación de imágenes que representan las formas y proporciones clave." },
      { paso: "Materiales y texturas", detalle: "Identificación de telas, acabados y texturas que refuerzan el concepto." },
      { paso: "Armado del moodboard", detalle: "Composición visual ordenada y coherente, lista para presentación al equipo." },
    ],
    herramientas: ["Adobe Photoshop", "Pinterest", "WGSN / Trendalytics", "Pantone Color Guide"],
    resultado:
      "Moodboard completo que funciona como guía visual para la colección. Orienta las decisiones de diseño, compras y comunicación con un criterio claro y fundamentado.",
    extras: [
      { label: "Temporada", value: "Primavera-Verano 2025" },
      { label: "Uso", value: "Brief interno para diseño de colección" },
    ],
  },

  "moodboard-terracota": {
    title: "Moodboard — Paleta Terracota",
    category: "Investigación de Tendencias",
    year: "2025",
    hero: "/images/trabajos/moodboard-terracota.png",
    rol: "Investigadora de Tendencias / Diseñadora",
    descripcion:
      "Exploración de la paleta terracota para otoño-invierno. Referencias de color, textura, estilismo y materiales naturales con foco en la calidez y la actualidad de la tendencia.",
    contexto:
      "La terracota tiene una presencia fuerte en varias temporadas consecutivas pero evoluciona cada vez. Este moodboard identifica cómo se lee el color en el momento actual: más apagado, más saturado, con qué texturas convive.",
    habilidades: [
      "Investigación de tendencias",
      "Análisis de color",
      "Curación visual",
      "Moodboarding",
      "Selección de materiales",
      "Identificación de paletas",
      "Styling de referencias",
      "Presentación creativa",
    ],
    proceso: [
      { paso: "Rastreo de tendencia", detalle: "Análisis de pasarelas OI y street style para identificar la lectura actual del terracota." },
      { paso: "Definición de rango cromático", detalle: "Selección de los tonos exactos del espectro: del ladrillo al salmón, del óxido al nude." },
      { paso: "Referencias editoriales", detalle: "Curación de imágenes de revistas y campañas que usan el color de forma destacada." },
      { paso: "Materiales", detalle: "Identificación de telas y texturas que potencian la paleta: lana, suede, cuero, lino." },
      { paso: "Composición final", detalle: "Armado del moodboard con jerarquía visual clara y paleta de color explícita." },
    ],
    herramientas: ["Adobe Photoshop", "Pinterest", "Referencias editoriales", "Pantone Color Guide"],
    resultado:
      "Guía visual de la tendencia terracota aplicada a la temporada OI. Usada como punto de partida para decisiones de paleta en diseño y compras.",
    extras: [
      { label: "Temporada", value: "Otoño-Invierno 2025" },
      { label: "Enfoque", value: "Color + materiales naturales" },
    ],
  },

  "moodboard-metalico": {
    title: "Moodboard — Tendencia Metálica",
    category: "Investigación de Tendencias",
    year: "2025",
    hero: "/images/trabajos/moodboard-metalico.png",
    rol: "Investigadora de Tendencias / Diseñadora",
    descripcion:
      "Investigación de la tendencia metálica: telas iridiscentes, pantones plateados y dorados, referencias editoriales de alto impacto. Una apuesta estética con potencial comercial creciente.",
    contexto:
      "Lo metálico dejó de ser solo nocturno. La tendencia se expande hacia el día a día con nuevas texturas, cortes y combinaciones. El moodboard captura esa evolución con referencias actuales de desfiles y calle.",
    habilidades: [
      "Análisis de tendencias emergentes",
      "Investigación de materiales innovadores",
      "Curación de referencias de alto impacto",
      "Moodboarding",
      "Identificación de pantones especiales",
      "Tendencias de temporada",
      "Presentación de propuestas",
    ],
    proceso: [
      { paso: "Mapeo de la tendencia", detalle: "Identificación de la presencia metálica en pasarelas, street style y cultura pop." },
      { paso: "Tipos de metálico", detalle: "Diferenciación entre plateado, dorado, cobre, holográfico e iridiscente." },
      { paso: "Referencias editoriales", detalle: "Curación de imágenes de alto impacto visual que comunican la tendencia con claridad." },
      { paso: "Materiales y técnicas", detalle: "Investigación de telas metalizadas, laminados, bordados con hilo metálico y acabados especiales." },
      { paso: "Aplicación comercial", detalle: "Análisis de cómo la tendencia puede adaptarse a productos de consumo masivo." },
    ],
    herramientas: ["Adobe Photoshop", "WGSN", "Pinterest", "Referencias de pasarelas"],
    resultado:
      "Moodboard de tendencia metálica que orienta el uso del material en colecciones y comunica el potencial estético al equipo de diseño y dirección.",
    extras: [
      { label: "Temporada", value: "Primavera-Verano 2025" },
      { label: "Enfoque", value: "Telas especiales + referencias editoriales" },
    ],
  },

  "moodboard-verde": {
    title: "Moodboard — Paleta Verde",
    category: "Investigación de Tendencias",
    year: "2025",
    hero: "/images/trabajos/moodboard-verde.png",
    rol: "Investigadora de Tendencias / Diseñadora",
    descripcion:
      "Investigación de la tendencia verde para primavera-verano: paleta desde el verde agua hasta el botella, materiales naturales, referencias de styling fresco y contemporáneo.",
    contexto:
      "El verde es el color de la temporada desde hace varios años pero cada vez se resignifica. Este moodboard analiza qué versión del verde es relevante ahora y cómo combinarlo con otros colores y materiales.",
    habilidades: [
      "Investigación de tendencias",
      "Análisis cromático",
      "Curación de referencias",
      "Moodboarding",
      "Materiales naturales y sustentables",
      "Styling contemporáneo",
      "Presentación de propuestas",
    ],
    proceso: [
      { paso: "Análisis de la tendencia", detalle: "Revisión de las distintas lecturas del verde en pasarelas y medios de moda." },
      { paso: "Definición de rango", detalle: "Selección de tonos: verde agua, salvia, menta, botella, oliva, esmeralda." },
      { paso: "Materiales", detalle: "Identificación de fibras naturales y texturas que van con la paleta: lino, algodón, seda." },
      { paso: "Combinaciones de color", detalle: "Análisis de combinaciones que funcionan: verde + blanco, verde + terracota, verde tonal." },
      { paso: "Armado final", detalle: "Moodboard con jerarquía clara y paleta de color explícita para presentación." },
    ],
    herramientas: ["Adobe Photoshop", "Pinterest", "Pantone Color Guide", "Referencias de desfiles"],
    resultado:
      "Guía visual de la paleta verde para PV 2025. Usada para orientar decisiones de diseño, compras de telas y selección de paleta en colección.",
    extras: [
      { label: "Temporada", value: "Primavera-Verano 2025" },
      { label: "Enfoque", value: "Color + materiales naturales" },
    ],
  },

  "diseno-teatral": {
    title: "Diseño Teatral",
    category: "Ilustración y Vestuario",
    year: "2023",
    hero: "/images/trabajos/proyecto-teatral.png",
    rol: "Diseñadora de Vestuario",
    descripcion:
      "Diseño de indumentaria para producción teatral: investigación histórica del período, bocetos técnicos de cada personaje y fichas de confección para cada pieza del vestuario.",
    contexto:
      "El diseño de vestuario teatral combina rigor histórico con interpretación creativa. Cada prenda tiene que comunicar quién es el personaje desde el primer momento en que aparece en escena.",
    habilidades: [
      "Diseño de vestuario teatral",
      "Investigación histórica",
      "Ilustración técnica",
      "Análisis de personajes",
      "Fichas de confección",
      "Coordinación con equipo de producción",
      "Construcción de identidad visual",
      "Selección de materiales para escena",
    ],
    proceso: [
      { paso: "Análisis de texto", detalle: "Lectura del guión, análisis de personajes y contexto histórico-cultural de la obra." },
      { paso: "Investigación histórica", detalle: "Estudio del período: vestimenta, materiales, colores, accesorios y jerarquías sociales." },
      { paso: "Moodboard por personaje", detalle: "Construcción de un universo visual para cada personaje, alineado con la dirección del espectáculo." },
      { paso: "Bocetos técnicos", detalle: "Ilustración de cada prenda con detalles constructivos, accesorios y variantes de color." },
      { paso: "Fichas de confección", detalle: "Documentación técnica por pieza para que el equipo de sastrería pueda ejecutar el diseño." },
    ],
    herramientas: ["Adobe Illustrator", "Técnica mixta (tinta + acuarela)", "Investigación bibliográfica"],
    resultado:
      "Colección completa de diseños para todos los personajes de la obra, con documentación técnica lista para confección. Coherencia visual total entre el concepto escénico y el vestuario.",
    extras: [
      { label: "Personajes", value: "Múltiples (elenco completo)" },
      { label: "Contexto", value: "Producción teatral universitaria / independiente" },
    ],
  },

  "ilustracion-moda": {
    title: "Ilustración de Moda",
    category: "Ilustración Técnica y Artística",
    year: "2023",
    hero: "/images/trabajos/ilustracion-armadura.png",
    rol: "Ilustradora de Moda",
    descripcion:
      "Ilustración técnica y artística de indumentaria: representación de volumen, texturas, siluetas y detalles constructivos. Usado como herramienta de diseño y comunicación creativa.",
    contexto:
      "La ilustración de moda tiene dos funciones: explorar ideas rápido antes de pasar a la ficha técnica, y comunicar la visión estética de una pieza de manera impactante. Estas ilustraciones cumplen las dos.",
    habilidades: [
      "Ilustración de moda",
      "Representación técnica de prendas",
      "Proporción y anatomía de figurín",
      "Representación de texturas y volumen",
      "Técnica mixta",
      "Ilustración digital",
      "Comunicación visual",
      "Exploración creativa",
    ],
    proceso: [
      { paso: "Definición del concepto", detalle: "Identificación de lo que la ilustración tiene que comunicar: silueta, textura o actitud." },
      { paso: "Boceto de figurín", detalle: "Construcción del cuerpo y pose que mejor muestra la prenda." },
      { paso: "Desarrollo de la prenda", detalle: "Representación de la construcción, caída, pliegues y detalles del diseño." },
      { paso: "Texturas y materiales", detalle: "Técnica aplicada para representar diferentes materiales: seda, cuero, tejido, organza." },
      { paso: "Finalización", detalle: "Ajuste de color, línea y composición para la presentación o uso editorial." },
    ],
    herramientas: ["Tinta china", "Acuarela", "Adobe Photoshop", "Adobe Illustrator", "Lápiz y papel"],
    resultado:
      "Serie de ilustraciones de moda con identidad propia, usadas como herramienta de diseño y comunicación visual de proyectos de colección.",
    extras: [
      { label: "Técnica", value: "Mixta: analógico + digital" },
      { label: "Uso", value: "Portfolio, exploración de colección, presentación" },
    ],
  },

  "accesorios": {
    title: "Diseño de Accesorios",
    category: "Diseño de Producto",
    year: "2023",
    hero: "/images/trabajos/accesorios-bolsos.png",
    rol: "Diseñadora de Accesorios y Producto",
    descripcion:
      "Diseño de bolsos y accesorios funcionales: desarrollo de producto desde el concepto hasta la producción, con selección de materiales, herrajes y acabados.",
    contexto:
      "Los accesorios definen y completan un look. Diseñarlos implica pensar en función, durabilidad, materiales y también en cómo dialogan con la identidad de la colección a la que pertenecen.",
    habilidades: [
      "Diseño de accesorios",
      "Diseño de bolsos",
      "Selección de cuero y materiales",
      "Herrajes y avíos metálicos",
      "Fichas técnicas de accesorios",
      "Construcción y marroquinería",
      "Identidad de producto",
      "Desarrollo de colección de accesorios",
    ],
    proceso: [
      { paso: "Concepto", detalle: "Definición del tipo de accesorio, su función, usuario y relación con la colección." },
      { paso: "Bocetos", detalle: "Dibujo de las distintas opciones de forma, proporciones, bolsillos, cierres y detalles." },
      { paso: "Materiales", detalle: "Selección de cuero (natural o sintético), tela, lonas o materiales alternativos según el concepto." },
      { paso: "Herrajes y avíos", detalle: "Elección de cierres, trabillas, argollas, remaches, hebillas y cordones." },
      { paso: "Fichas técnicas", detalle: "Documentación técnica de construcción, medidas y materiales para producción." },
      { paso: "Producción", detalle: "Coordinación con taller especializado, seguimiento de muestra y control de calidad." },
    ],
    herramientas: ["Adobe Illustrator", "CorelDRAW", "Muestras de materiales", "Fichas técnicas de accesorios"],
    resultado:
      "Línea de bolsos y accesorios con identidad propia, fichas técnicas completas y producción lista. Complemento integral para las colecciones de indumentaria.",
    extras: [
      { label: "Piezas desarrolladas", value: "Bolsos, carteras, accesorios de cuero" },
      { label: "Contexto", value: "Colección universitaria / portfolio profesional" },
    ],
  },
};

export function ProjectDetail() {
  const { projectId } = useParams();
  const project = projectId ? projectData[projectId] : null;

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-cream)' }}>
        <div className="text-center">
          <p className="text-[11px] tracking-[0.3em] uppercase opacity-50 mb-4" style={{ fontFamily: 'var(--font-body)' }}>
            Proyecto no encontrado
          </p>
          <Link to="/work" className="text-[var(--color-burgundy)] hover:opacity-60 transition-opacity" style={{ fontFamily: 'var(--font-body)' }}>
            ← Volver a trabajos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--color-cream)' }}>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-[70vh] md:h-screen overflow-hidden"
      >
        <img
          src={project.hero}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/70" />

        <Link
          to="/work"
          className="absolute top-28 md:top-32 left-6 lg:left-12 z-10 inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="text-[11px] tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}>
            Volver a trabajos
          </span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="absolute bottom-12 md:bottom-20 left-6 lg:left-12 right-6 lg:right-12"
        >
          <p className="text-[11px] tracking-[0.3em] uppercase text-white/70 mb-4"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}>
            {project.category} — {project.year}
          </p>
          <h1
            className="text-4xl md:text-6xl lg:text-8xl text-white m-0 italic"
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, lineHeight: 1.05 }}
          >
            {project.title}
          </h1>
        </motion.div>
      </motion.div>

      {/* Contenido principal */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-20 md:py-32">

        {/* Rol + descripción */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20 md:mb-28 border-b border-black/10 pb-20 md:pb-28"
        >
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase opacity-40 mb-3"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
              — Rol
            </p>
            <p className="text-base" style={{ fontFamily: 'var(--font-body)', fontWeight: 400, color: 'var(--color-burgundy)' }}>
              {project.rol}
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="text-[11px] tracking-[0.3em] uppercase opacity-40 mb-3"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
              — Descripción
            </p>
            <p className="text-lg md:text-xl leading-relaxed opacity-75"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.8 }}>
              {project.descripcion}
            </p>
          </div>
        </motion.div>

        {/* Contexto */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-28"
        >
          <p className="text-[11px] tracking-[0.3em] uppercase opacity-40 mb-6"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
            — Contexto y desafío
          </p>
          <p
            className="text-2xl md:text-3xl italic leading-relaxed max-w-3xl"
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, lineHeight: 1.6, color: 'var(--color-burgundy)', opacity: 0.85 }}
          >
            "{project.contexto}"
          </p>
        </motion.div>

        {/* Habilidades */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-28"
        >
          <p className="text-[11px] tracking-[0.3em] uppercase opacity-40 mb-6"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
            — Habilidades aplicadas
          </p>
          <div className="flex flex-wrap gap-3">
            {project.habilidades.map((h) => (
              <span
                key={h}
                className="px-4 py-2 text-[11px] tracking-[0.1em] uppercase border border-black/15"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 500, color: 'var(--color-burgundy)' }}
              >
                {h}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Proceso */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-28"
        >
          <p className="text-[11px] tracking-[0.3em] uppercase opacity-40 mb-10"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
            — Proceso de trabajo
          </p>
          <div className="space-y-0">
            {project.proceso.map((p, i) => (
              <motion.div
                key={p.paso}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-[80px_1fr] gap-4 md:gap-8 py-6 border-b border-black/8"
              >
                <span
                  className="text-4xl md:text-5xl opacity-15 font-light self-start"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-burgundy)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3
                    className="text-lg italic mb-2 m-0"
                    style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, color: 'var(--color-burgundy)' }}
                  >
                    {p.paso}
                  </h3>
                  <p className="text-base opacity-60 leading-relaxed m-0"
                    style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.75 }}>
                    {p.detalle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Herramientas + extras */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 md:mb-28"
        >
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase opacity-40 mb-6"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
              — Herramientas y software
            </p>
            <ul className="space-y-2">
              {project.herramientas.map((h) => (
                <li key={h} className="flex items-center gap-3 text-base opacity-65"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}>
                  <span className="w-4 h-px bg-current opacity-40 flex-shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          {project.extras && (
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase opacity-40 mb-6"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                — Datos del proyecto
              </p>
              <ul className="space-y-4">
                {project.extras.map((e) => (
                  <li key={e.label}>
                    <span className="text-[10px] tracking-[0.2em] uppercase opacity-40 block mb-1"
                      style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                      {e.label}
                    </span>
                    <span className="text-base opacity-70"
                      style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}>
                      {e.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>

        {/* Resultado */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-12 px-10 md:px-14 mb-20 md:mb-28"
          style={{ background: 'var(--color-sage)', opacity: 1 }}
        >
          <p className="text-[11px] tracking-[0.3em] uppercase opacity-60 mb-5"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
            — Resultado
          </p>
          <p
            className="text-xl md:text-2xl leading-relaxed m-0"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 400, lineHeight: 1.75, color: 'var(--color-burgundy)' }}
          >
            {project.resultado}
          </p>
        </motion.div>

      </div>

      {/* Footer nav */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="border-t border-black/10 py-12 md:py-16"
      >
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <Link
            to="/work"
            className="inline-flex items-center gap-3 group opacity-60 hover:opacity-100 transition-opacity"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="text-[11px] tracking-[0.3em] uppercase" style={{ fontWeight: 500 }}>
              Ver todos los trabajos
            </span>
          </Link>
          <Link
            to="/contact"
            className="inline-block px-10 py-4 text-white text-[11px] tracking-[0.2em] uppercase hover:opacity-80 transition-all duration-300"
            style={{ background: 'var(--color-burgundy)', fontFamily: 'var(--font-body)', fontWeight: 600 }}
          >
            Trabajemos juntos →
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
