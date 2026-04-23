// ============================================================
// animations.js — Variantes de Framer Motion reutilizables
// ============================================================
// Importar en cualquier componente:
// import { fadeInUp, staggerContainer, scaleIn } from "../styles/animations"
// ============================================================

// ----------------------------------------------------------
// ENTRADAS BÁSICAS — Para elementos individuales
// ----------------------------------------------------------

// Entrada desde abajo con fade — la más usada en secciones
export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
}

// Entrada desde arriba con fade
export const fadeInDown = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

// Entrada desde la izquierda
export const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

// Entrada desde la derecha
export const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

// Solo fade sin movimiento — para overlays y fondos
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

// Escala con fade — para cards, imágenes, modales
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
  },
}

// Escala suave sin bounce — para elementos más formales
export const scaleInSmooth = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
}

// ----------------------------------------------------------
// CONTENEDORES CON STAGGER — Para listas y grids de cards
// ----------------------------------------------------------

// Contenedor que escalonará la entrada de sus hijos
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

// Stagger más lento — para secciones con pocos elementos grandes
export const staggerContainerSlow = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.15,
    },
  },
}

// Stagger rápido — para listas largas o iconos
export const staggerContainerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
}

// ----------------------------------------------------------
// HERO — Animaciones específicas para secciones hero
// ----------------------------------------------------------

// Texto principal del hero — entrada dramática
export const heroTitle = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
}

// Subtítulo del hero — entrada más suave y retrasada
export const heroSubtitle = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
      delay: 0.2,
    },
  },
}

// CTAs del hero
export const heroCTA = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      delay: 0.4,
    },
  },
}

// ----------------------------------------------------------
// PAGE TRANSITIONS — Para AnimatePresence en el router
// ----------------------------------------------------------

// Transición estándar entre páginas
export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.25, ease: "easeIn" },
  },
}

// Transición con slide horizontal — para wizards o pasos
export const slideTransition = {
  initial: { opacity: 0, x: 60 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    x: -40,
    transition: { duration: 0.25, ease: "easeIn" },
  },
}

// ----------------------------------------------------------
// HOVER — Props para whileHover en elementos interactivos
// ----------------------------------------------------------

// Hover para botones — escala sutil
export const buttonHover = {
  scale: 1.03,
  transition: { duration: 0.15, ease: "easeOut" },
}

// Hover para cards — lift effect
export const cardHover = {
  y: -6,
  scale: 1.01,
  transition: { duration: 0.25, ease: "easeOut" },
}

// Hover para imágenes en galería
export const imageHover = {
  scale: 1.05,
  transition: { duration: 0.4, ease: "easeOut" },
}

// Hover para iconos
export const iconHover = {
  scale: 1.15,
  rotate: 5,
  transition: { duration: 0.2, ease: "easeOut" },
}

// Tap — feedback táctil en botones
export const tapScale = {
  scale: 0.96,
  transition: { duration: 0.1 },
}

// ----------------------------------------------------------
// UTILIDADES — Helpers para uso común
// ----------------------------------------------------------

// Configuración viewport estándar para whileInView
// Uso: <motion.div whileInView="visible" viewport={viewportOnce}>
export const viewportOnce = {
  once: true,
  margin: "-80px",
}

// Viewport con threshold mayor — para secciones que necesitan estar más visibles
export const viewportEager = {
  once: true,
  margin: "-40px",
  amount: 0.3,
}

// ----------------------------------------------------------
// FLOATING — Animación de flotación continua (logos, badges)
// ----------------------------------------------------------
export const floatingAnimation = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
}

// Pulso suave — para badges de "disponible" o WhatsApp
export const pulseAnimation = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.85, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
}
