// ============================================================
// content.js — Archivo central de contenido editable
// ============================================================
// INSTRUCCIONES: Todos los textos del sitio viven aquí.
// Edita este archivo para personalizar el template.
// Los campos con {{...}} son los que DEBES reemplazar.
// ============================================================

export const content = {

  // ----------------------------------------------------------
  // DATOS DEL NEGOCIO — Empieza aquí
  // ----------------------------------------------------------
  business: {
    name: "{{Nombre del Negocio}}",
    tagline: "{{Tu slogan o propuesta de valor}}",
    description: "{{Descripción breve del negocio en 1-2 oraciones.}}",
    phone: "{{+52 55 0000 0000}}",
    // Número de WhatsApp sin espacios ni símbolos — ej: 5215512345678
    whatsapp: "{{5215500000000}}",
    email: "{{contacto@tunegocio.com}}",
    address: "{{Calle y número, Colonia}}",
    city: "{{Ciudad, Estado, CP}}",
    // Horario de atención
    hours: {
      weekdays: "{{Lunes a Viernes: 9:00 – 18:00}}",
      saturday: "{{Sábado: 10:00 – 14:00}}",
      sunday: "{{Cerrado}}",
    },
    // Links de redes sociales — dejar vacío ("") si no aplica
    social: {
      instagram: "{{https://instagram.com/tunegocio}}",
      facebook: "{{https://facebook.com/tunegocio}}",
      tiktok: "",
      youtube: "",
      linkedin: "",
    },
  },

  // ----------------------------------------------------------
  // SECCIÓN HERO — Primera pantalla del sitio
  // ----------------------------------------------------------
  hero: {
    headline: "{{Título principal impactante del negocio}}",
    subheadline: "{{Subtítulo que explica qué haces y para quién}}",
    cta: {
      primary: "{{Texto del botón principal}}",       // Ej: "Agendar cita"
      secondary: "{{Texto del botón secundario}}",    // Ej: "Ver servicios"
    },
    // URL de imagen de fondo del hero (Unsplash)
    backgroundImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&q=80",
  },

  // ----------------------------------------------------------
  // SERVICIOS — Lista de servicios o productos principales
  // ----------------------------------------------------------
  services: {
    sectionTitle: "{{Nuestros Servicios}}",
    sectionSubtitle: "{{Descripción breve de la sección de servicios}}",
    items: [
      {
        id: 1,
        icon: "star",                               // Nombre de ícono de Lucide
        title: "{{Servicio 1}}",
        description: "{{Descripción del servicio 1 en 1-2 oraciones.}}",
        price: "{{Desde $000}}",                    // Dejar vacío si no aplica
      },
      {
        id: 2,
        icon: "zap",
        title: "{{Servicio 2}}",
        description: "{{Descripción del servicio 2 en 1-2 oraciones.}}",
        price: "{{Desde $000}}",
      },
      {
        id: 3,
        icon: "shield",
        title: "{{Servicio 3}}",
        description: "{{Descripción del servicio 3 en 1-2 oraciones.}}",
        price: "{{Desde $000}}",
      },
      {
        id: 4,
        icon: "heart",
        title: "{{Servicio 4}}",
        description: "{{Descripción del servicio 4 en 1-2 oraciones.}}",
        price: "{{Desde $000}}",
      },
    ],
  },

  // ----------------------------------------------------------
  // PRECIOS — Planes o paquetes (solo en templates que aplica)
  // ----------------------------------------------------------
  pricing: {
    sectionTitle: "{{Nuestros Planes}}",
    sectionSubtitle: "{{Elige el plan que mejor se adapte a tus necesidades}}",
    plans: [
      {
        id: 1,
        name: "{{Plan Básico}}",
        price: "${{000}}",
        period: "{{/ mes}}",
        description: "{{Ideal para quienes están comenzando}}",
        featured: false,                            // true = resaltado visualmente
        features: [
          "{{Característica 1}}",
          "{{Característica 2}}",
          "{{Característica 3}}",
        ],
        cta: "{{Comenzar}}",
      },
      {
        id: 2,
        name: "{{Plan Pro}}",
        price: "${{000}}",
        period: "{{/ mes}}",
        description: "{{La opción más popular}}",
        featured: true,
        features: [
          "{{Todo lo del plan básico}}",
          "{{Característica exclusiva 1}}",
          "{{Característica exclusiva 2}}",
          "{{Característica exclusiva 3}}",
        ],
        cta: "{{Elegir Pro}}",
      },
      {
        id: 3,
        name: "{{Plan Premium}}",
        price: "${{000}}",
        period: "{{/ mes}}",
        description: "{{Para quienes quieren lo mejor}}",
        featured: false,
        features: [
          "{{Todo lo del plan Pro}}",
          "{{Característica premium 1}}",
          "{{Característica premium 2}}",
          "{{Soporte prioritario}}",
        ],
        cta: "{{Contactar}}",
      },
    ],
  },

  // ----------------------------------------------------------
  // GALERÍA — Imágenes del negocio o portafolio
  // ----------------------------------------------------------
  gallery: {
    sectionTitle: "{{Nuestra Galería}}",
    sectionSubtitle: "{{Conoce nuestro trabajo y nuestras instalaciones}}",
    // Reemplazar con URLs de Unsplash relevantes al nicho
    images: [
      { id: 1, url: "https://images.unsplash.com/photo-1560066984-138daaa8b7a9?w=800&q=80", alt: "{{Descripción imagen 1}}" },
      { id: 2, url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80", alt: "{{Descripción imagen 2}}" },
      { id: 3, url: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&q=80", alt: "{{Descripción imagen 3}}" },
      { id: 4, url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80", alt: "{{Descripción imagen 4}}" },
      { id: 5, url: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80", alt: "{{Descripción imagen 5}}" },
      { id: 6, url: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=800&q=80", alt: "{{Descripción imagen 6}}" },
    ],
  },

  // ----------------------------------------------------------
  // TESTIMONIOS — Opiniones de clientes
  // ----------------------------------------------------------
  testimonials: {
    sectionTitle: "{{Lo que dicen nuestros clientes}}",
    items: [
      {
        id: 1,
        name: "{{Nombre Cliente 1}}",
        role: "{{Cliente desde 2023}}",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        text: "{{Testimonio positivo y creíble del cliente 1. Específico sobre qué mejoró o qué le gustó del servicio.}}",
        rating: 5,
      },
      {
        id: 2,
        name: "{{Nombre Cliente 2}}",
        role: "{{Cliente frecuente}}",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
        text: "{{Testimonio positivo y creíble del cliente 2. Diferente ángulo al primero.}}",
        rating: 5,
      },
      {
        id: 3,
        name: "{{Nombre Cliente 3}}",
        role: "{{Cliente desde 2022}}",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
        text: "{{Testimonio positivo y creíble del cliente 3. Mencionar resultado concreto obtenido.}}",
        rating: 5,
      },
    ],
  },

  // ----------------------------------------------------------
  // EQUIPO — Miembros del negocio (opcional según nicho)
  // ----------------------------------------------------------
  team: {
    sectionTitle: "{{Nuestro Equipo}}",
    sectionSubtitle: "{{Profesionales dedicados a tu bienestar}}",
    members: [
      {
        id: 1,
        name: "{{Nombre del profesional}}",
        role: "{{Especialidad o cargo}}",
        bio: "{{Descripción breve de 1-2 oraciones sobre experiencia o enfoque.}}",
        photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
      },
      {
        id: 2,
        name: "{{Nombre del profesional 2}}",
        role: "{{Especialidad o cargo}}",
        bio: "{{Descripción breve de 1-2 oraciones sobre experiencia o enfoque.}}",
        photo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80",
      },
    ],
  },

  // ----------------------------------------------------------
  // BLOG — Posts placeholder (Tier 3)
  // ----------------------------------------------------------
  blog: {
    sectionTitle: "{{Blog y Consejos}}",
    sectionSubtitle: "{{Contenido útil para nuestros clientes}}",
    posts: [
      {
        id: 1,
        title: "{{Título del artículo 1}}",
        excerpt: "{{Resumen breve del artículo en 2-3 oraciones que inviten a leer más.}}",
        date: "{{15 enero 2025}}",
        category: "{{Categoría}}",
        readTime: "{{5 min}}",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80",
        slug: "articulo-1",
      },
      {
        id: 2,
        title: "{{Título del artículo 2}}",
        excerpt: "{{Resumen breve del artículo en 2-3 oraciones que inviten a leer más.}}",
        date: "{{22 enero 2025}}",
        category: "{{Categoría}}",
        readTime: "{{4 min}}",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
        slug: "articulo-2",
      },
      {
        id: 3,
        title: "{{Título del artículo 3}}",
        excerpt: "{{Resumen breve del artículo en 2-3 oraciones que inviten a leer más.}}",
        date: "{{30 enero 2025}}",
        category: "{{Categoría}}",
        readTime: "{{6 min}}",
        image: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&q=80",
        slug: "articulo-3",
      },
    ],
  },

  // ----------------------------------------------------------
  // CONTACTO — Datos y mensaje de WhatsApp
  // ----------------------------------------------------------
  contact: {
    sectionTitle: "{{Contáctanos}}",
    sectionSubtitle: "{{Estamos aquí para ayudarte. Escríbenos cuando gustes.}}",
    formTitle: "{{Envíanos un mensaje}}",
    // Mensaje predefinido al abrir WhatsApp — personalizar por nicho
    whatsapp: {
      defaultMessage: "{{Hola, me interesa conocer más sobre sus servicios. ¿Podrían darme más información?}}",
      buttonText: "Escríbenos por WhatsApp",
    },
    // Texto del mapa (embed de Google Maps — pegar URL del negocio)
    mapEmbed: "{{URL_EMBED_GOOGLE_MAPS}}",
  },

  // ----------------------------------------------------------
  // NAVBAR — Elementos de navegación
  // ----------------------------------------------------------
  nav: {
    // Links de navegación — ajustar según páginas del tier
    links: [
      { label: "Inicio", href: "/" },
      { label: "Servicios", href: "/servicios" },
      { label: "Galería", href: "/galeria" },
      { label: "Contacto", href: "/contacto" },
    ],
    ctaText: "{{Agendar cita}}",
  },

  // ----------------------------------------------------------
  // FOOTER — Información del pie de página
  // ----------------------------------------------------------
  footer: {
    tagline: "{{Frase corta de cierre o misión del negocio.}}",
    copyright: `© ${new Date().getFullYear()} {{Nombre del Negocio}}. Todos los derechos reservados.`,
    // Texto de crédito del desarrollador — cambiar o eliminar
    credit: "Diseñado por AlphaDev Studios",
    creditUrl: "https://alphadevstudios.com",
  },

  // ----------------------------------------------------------
  // STATS — Números que generan confianza (opcional)
  // ----------------------------------------------------------
  stats: [
    { value: "{{500+}}", label: "{{Clientes satisfechos}}" },
    { value: "{{10+}}", label: "{{Años de experiencia}}" },
    { value: "{{98%}}", label: "{{Tasa de satisfacción}}" },
    { value: "{{24/7}}", label: "{{Atención disponible}}" },
  ],

}

export default content
