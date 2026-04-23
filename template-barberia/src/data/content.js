// ============================================================
// content.js — Contenido editable de la Barbería
// Reemplaza los valores {{...}} con la info real del negocio
// ============================================================

export const content = {

  // Datos principales del negocio
  business: {
    name: "{{El Nombre de la Barbería}}",
    tagline: "{{El arte del corte clásico, la experiencia del caballero moderno}}",
    description: "{{Más de X años dando a los hombres el corte, el estilo y la atención que merecen.}}",
    phone: "{{+52 55 0000 0000}}",
    whatsapp: "{{5215500000000}}",
    email: "{{contacto@tubarberia.com}}",
    address: "{{Calle y número, Colonia}}",
    city: "{{Ciudad, Estado}}",
    hours: {
      weekdays: "Lunes a Viernes: 10:00 – 20:00",
      saturday: "Sábado: 9:00 – 18:00",
      sunday: "Domingo: 10:00 – 15:00",
    },
    social: {
      instagram: "{{https://instagram.com/tubarberia}}",
      facebook: "{{https://facebook.com/tubarberia}}",
      tiktok: "",
    },
  },

  // Sección Hero — primera impresión
  hero: {
    headline: "{{El Corte que\nDefine tu Estilo}}",
    subheadline: "{{Barbería premium en el corazón de la ciudad. Donde la tradición se encuentra con el estilo contemporáneo.}}",
    badge: "{{Desde 2015 · {{Ciudad}}}}",
    cta: {
      primary: "Reservar Ahora",
      secondary: "Ver Servicios",
    },
    backgroundImage: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1600&q=85",
    stats: [
      { value: "{{500+}}", label: "Clientes satisfechos" },
      { value: "{{8}}", label: "Años de experiencia" },
      { value: "{{4}}", label: "Barberos expertos" },
    ],
  },

  // Servicios con precios
  services: {
    sectionTitle: "Nuestros Servicios",
    sectionSubtitle: "{{Cada servicio ejecutado con precisión, técnica y el tiempo que merece}}",
    items: [
      {
        id: 1,
        numeral: "I",
        title: "Corte Clásico",
        description: "{{Corte tradicional con tijera y máquina, acabado impecable con navaja y aftershave.}}",
        duration: "45 min",
        price: "${{180}}",
        image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80",
      },
      {
        id: 2,
        numeral: "II",
        title: "Corte + Barba",
        description: "{{El combo completo: corte a la medida más perfilado y arreglo de barba con navaja caliente.}}",
        duration: "75 min",
        price: "${{280}}",
        image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80",
        featured: true,
      },
      {
        id: 3,
        numeral: "III",
        title: "Arreglo de Barba",
        description: "{{Perfilado, definición de líneas y tratamiento con aceites naturales para una barba saludable.}}",
        duration: "30 min",
        price: "${{130}}",
        image: "https://images.unsplash.com/photo-1593702288056-7cc0e8c94a13?w=600&q=80",
      },
      {
        id: 4,
        numeral: "IV",
        title: "Afeitado con Navaja",
        description: "{{El ritual clásico: toalla caliente, espuma artesanal y navaja recta para un afeitado perfecto.}}",
        duration: "40 min",
        price: "${{160}}",
        image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&q=80",
      },
      {
        id: 5,
        numeral: "V",
        title: "Corte Infantil",
        description: "{{Corte para los más pequeños, con paciencia y técnica adaptada. Hasta 12 años.}}",
        duration: "30 min",
        price: "${{120}}",
        image: "https://images.unsplash.com/photo-1634078988420-f8fb26166fdb?w=600&q=80",
      },
      {
        id: 6,
        numeral: "VI",
        title: "Tratamiento Capilar",
        description: "{{Hidratación profunda, control de caspa o tratamiento anticaída con productos profesionales.}}",
        duration: "50 min",
        price: "${{220}}",
        image: "https://images.unsplash.com/photo-1560066984-138daaa8b7a9?w=600&q=80",
      },
    ],
  },

  // Planes / paquetes de membresía
  pricing: {
    sectionTitle: "Planes de Membresía",
    sectionSubtitle: "{{Visitas frecuentes con precio preferente. El caballero que se cuida, ahorra.}}",
    plans: [
      {
        id: 1,
        name: "Clásico",
        price: "${{399}}",
        period: "/ mes",
        description: "Para el caballero que mantiene su estilo",
        featured: false,
        features: [
          "2 cortes al mes",
          "10% descuento en servicios adicionales",
          "Reserva prioritaria",
          "Producto de bienvenida",
        ],
        cta: "Elegir Clásico",
      },
      {
        id: 2,
        name: "Premium",
        price: "${{699}}",
        period: "/ mes",
        description: "La experiencia completa del caballero",
        featured: true,
        features: [
          "4 servicios al mes (combinables)",
          "20% descuento en productos",
          "Reserva VIP sin espera",
          "1 afeitado con navaja incluido",
          "Bebida de cortesía",
        ],
        cta: "Elegir Premium",
      },
      {
        id: 3,
        name: "Élite",
        price: "${{999}}",
        period: "/ mes",
        description: "Para quien no acepta menos que lo mejor",
        featured: false,
        features: [
          "Visitas ilimitadas",
          "30% descuento en productos",
          "Reserva dedicada — tu horario fijo",
          "Tratamiento capilar mensual",
          "Bebida premium incluida",
        ],
        cta: "Elegir Élite",
      },
    ],
  },

  // Galería de trabajos
  gallery: {
    sectionTitle: "Nuestro Trabajo",
    sectionSubtitle: "{{Cada corte es una firma. Cada barba, una obra.}}",
    images: [
      { id: 1, url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80", alt: "Corte clásico con fade" },
      { id: 2, url: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80", alt: "Arreglo de barba con navaja" },
      { id: 3, url: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80", alt: "Corte moderno texturizado" },
      { id: 4, url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&q=80", alt: "Afeitado clásico con toalla" },
      { id: 5, url: "https://images.unsplash.com/photo-1593702288056-7cc0e8c94a13?w=600&q=80", alt: "Barba delineada y perfilada" },
      { id: 6, url: "https://images.unsplash.com/photo-1622288432450-277d0fef5ed6?w=600&q=80", alt: "Interior de la barbería" },
      { id: 7, url: "https://images.unsplash.com/photo-1512864084360-7c0d4d1b3d9e?w=600&q=80", alt: "Corte fade con textura" },
      { id: 8, url: "https://images.unsplash.com/photo-1634078988420-f8fb26166fdb?w=600&q=80", alt: "Corte infantil" },
    ],
  },

  // Testimonios de clientes
  testimonials: {
    sectionTitle: "Lo que Dicen Nuestros Clientes",
    items: [
      {
        id: 1,
        name: "{{Carlos M.}}",
        role: "Cliente desde 2020",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
        text: "{{El mejor corte que he tenido en años. La atención es de primera y el ambiente te hace sentir en otro nivel. Ya no voy a ningún otro lado.}}",
        rating: 5,
      },
      {
        id: 2,
        name: "{{Roberto A.}}",
        role: "Miembro Premium",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
        text: "{{La membresía vale cada peso. Tengo mi horario fijo, me conocen por nombre y el corte siempre sale exactamente como lo pido.}}",
        rating: 5,
      },
      {
        id: 3,
        name: "{{Miguel T.}}",
        role: "Cliente frecuente",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
        text: "{{Vine por el afeitado con navaja y salí siendo cliente fiel. Ese nivel de detalle y técnica no lo encuentras en cualquier parte.}}",
        rating: 5,
      },
    ],
  },

  // Sección de reserva / CTA final
  booking: {
    headline: "{{Reserva tu Lugar}}",
    subheadline: "{{Sin filas. Sin esperas. Solo escríbenos y confirma tu cita en minutos.}}",
    cta: "Reservar por WhatsApp",
    whatsappMessage: "Hola, me gustaría reservar una cita en la barbería. ¿Tienen disponibilidad?",
    note: "{{Respondemos en menos de 10 minutos en horario de atención.}}",
  },

  // Navegación
  nav: {
    links: [
      { label: "Inicio", href: "/" },
      { label: "Servicios", href: "/servicios" },
      { label: "Galería", href: "/galeria" },
      { label: "Reservar", href: "/reservar" },
    ],
    ctaText: "Reservar Cita",
  },

  // Pie de página
  footer: {
    tagline: "{{Donde el hombre encuentra su mejor versión.}}",
    copyright: `© ${new Date().getFullYear()} {{Nombre de la Barbería}}. Todos los derechos reservados.`,
    credit: "Diseñado por AlphaDev Studios",
    creditUrl: "https://alphadevstudios.com",
  },
}

export default content
