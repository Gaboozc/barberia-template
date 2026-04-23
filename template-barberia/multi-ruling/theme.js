// ============================================================
// theme.js — Tokens de diseño del template
// ============================================================
// INSTRUCCIONES: Cambia los colores aquí para personalizar
// la paleta completa del sitio de tu cliente.
// Solo edita los valores entre comillas "".
// ============================================================

export const theme = {

  // ----------------------------------------------------------
  // COLORES — Paleta principal
  // ----------------------------------------------------------
  colors: {
    // Color principal del negocio (botones, acentos, links activos)
    // CAMBIAR: color de marca del cliente
    primary: "#e94560",

    // Variantes del color principal
    primaryHover: "#c73652",      // CAMBIAR: tono más oscuro del primary
    primaryLight: "#ff6b85",      // CAMBIAR: tono más claro del primary

    // Color secundario (fondos de secciones alternas, badges)
    // CAMBIAR: color complementario al primary
    secondary: "#0f3460",

    // Fondos
    bgBase: "#0a0a0f",            // CAMBIAR: fondo principal del sitio
    bgCard: "#12121a",            // CAMBIAR: fondo de tarjetas y paneles
    bgSection: "#0d0d18",         // CAMBIAR: fondo de secciones alternas
    bgOverlay: "rgba(0,0,0,0.6)", // CAMBIAR: overlay sobre imágenes

    // Textos
    textPrimary: "#ffffff",       // CAMBIAR: texto principal
    textSecondary: "#a0a0b8",     // CAMBIAR: texto secundario / subtítulos
    textMuted: "#606078",         // CAMBIAR: texto desactivado / placeholders

    // Bordes y separadores
    border: "rgba(255,255,255,0.08)",
    borderHover: "rgba(255,255,255,0.15)",

    // Estado de éxito, error, advertencia
    success: "#22c55e",
    error: "#ef4444",
    warning: "#f59e0b",

    // WhatsApp — no cambiar
    whatsapp: "#25D366",
    whatsappHover: "#1ebe5d",
  },

  // ----------------------------------------------------------
  // TIPOGRAFÍA — Fuentes del sitio
  // ----------------------------------------------------------
  fonts: {
    // Fuente de display — títulos grandes, hero, sección headers
    // CAMBIAR: fuente que refleje la personalidad del negocio
    // Opciones sugeridas: "Playfair Display", "Bebas Neue", "Montserrat", "Raleway"
    display: "'Playfair Display', Georgia, serif",

    // Fuente de cuerpo — texto corrido, párrafos, descripciones
    // CAMBIAR: fuente legible para textos largos
    body: "'DM Sans', 'Helvetica Neue', sans-serif",

    // Fuente monospace — precios, números, datos técnicos
    mono: "'JetBrains Mono', 'Courier New', monospace",
  },

  // ----------------------------------------------------------
  // IMPORTACIÓN DE FUENTES — Pegar en index.css
  // ----------------------------------------------------------
  // @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  // ----------------------------------------------------------
  // ESPACIADO — Sistema de espaciado consistente
  // ----------------------------------------------------------
  spacing: {
    sectionPaddingY: "py-20 md:py-28",    // Padding vertical de secciones
    containerMaxWidth: "max-w-6xl",        // Ancho máximo del contenedor
    containerPadding: "px-4 md:px-8",     // Padding horizontal del contenedor
  },

  // ----------------------------------------------------------
  // BORDES Y RADIOS
  // ----------------------------------------------------------
  radius: {
    sm: "rounded-md",
    md: "rounded-xl",
    lg: "rounded-2xl",
    full: "rounded-full",
  },

  // ----------------------------------------------------------
  // SOMBRAS
  // ----------------------------------------------------------
  shadows: {
    card: "0 4px 24px rgba(0,0,0,0.3)",
    cardHover: "0 8px 40px rgba(0,0,0,0.5)",
    glow: "0 0 30px rgba(233,69,96,0.3)",    // CAMBIAR: usar color primary con opacidad
    button: "0 4px 15px rgba(233,69,96,0.4)", // CAMBIAR: usar color primary con opacidad
  },

  // ----------------------------------------------------------
  // GRADIENTES
  // ----------------------------------------------------------
  gradients: {
    // Gradiente principal — hero backgrounds, secciones destacadas
    // CAMBIAR: usar colores primary y secondary del cliente
    primary: "linear-gradient(135deg, #0a0a0f 0%, #0f3460 100%)",
    card: "linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
    overlay: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.8) 100%)",
    text: "linear-gradient(135deg, #ffffff 0%, #a0a0b8 100%)",
  },

  // ----------------------------------------------------------
  // TRANSICIONES — Consistencia en animaciones CSS
  // ----------------------------------------------------------
  transitions: {
    fast: "all 0.15s ease",
    base: "all 0.25s ease",
    slow: "all 0.4s ease",
    bounce: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
  },

  // ----------------------------------------------------------
  // BREAKPOINTS — Referencia (Tailwind estándar)
  // ----------------------------------------------------------
  // sm: 640px | md: 768px | lg: 1024px | xl: 1280px | 2xl: 1536px

}

// ----------------------------------------------------------
// HELPER — Genera variables CSS desde el tema
// Usar en index.css: :root { ...generateCSSVars() }
// ----------------------------------------------------------
export const generateCSSVars = () => {
  // Convierte el objeto de colores a variables CSS
  return Object.entries(theme.colors)
    .map(([key, value]) => `--color-${key}: ${value};`)
    .join("\n  ")
}

export default theme
