// Variantes de Framer Motion reutilizables para el template de barbería

// Entrada desde abajo con fade — usada en secciones y cards
export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

// Entrada solo con fade — para overlays y fondos
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
}

// Entrada desde la izquierda
export const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
}

// Entrada desde la derecha
export const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
}

// Escala con fade — para cards de servicios y galería
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] } },
}

// Contenedor que escalonará la entrada de sus hijos
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

// Stagger más lento para secciones con pocos elementos grandes
export const staggerSlow = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } },
}

// Animaciones para el hero — más impactantes
export const heroTitle = {
  hidden: { opacity: 0, y: 70, skewY: 2 },
  visible: { opacity: 1, y: 0, skewY: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

export const heroSubtitle = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut", delay: 0.25 } },
}

export const heroCTA = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", delay: 0.45 } },
}

// Transición de página para AnimatePresence
export const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25, ease: "easeIn" } },
}

// Configuración de viewport estándar para whileInView
export const viewportOnce = { once: true, margin: "-80px" }

// Props de hover para cards
export const cardHover = {
  y: -6,
  transition: { duration: 0.25, ease: "easeOut" },
}

// Props de hover para botones
export const buttonHover = {
  scale: 1.03,
  transition: { duration: 0.15 },
}

// Pulso para el botón de WhatsApp
export const pulseAnimation = {
  animate: {
    scale: [1, 1.08, 1],
    boxShadow: [
      "0 0 0 0 rgba(37,211,102,0.4)",
      "0 0 0 12px rgba(37,211,102,0)",
      "0 0 0 0 rgba(37,211,102,0)",
    ],
    transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
  },
}
