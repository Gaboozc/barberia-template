// Componente reutilizable para encabezados de sección con estilo consistente
import { motion } from "framer-motion"
import { fadeInUp, viewportOnce } from "../../styles/animations"

const SectionHeader = ({
  // Número romano decorativo opcional
  numeral,
  // Título principal de la sección
  title,
  // Subtítulo opcional
  subtitle,
  // Alineación: "center" | "left"
  align = "center",
  // Clase adicional
  className = "",
}) => {
  return (
    // Contenedor del encabezado con animación de entrada
    <motion.div
      className={`mb-14 ${align === "center" ? "text-center" : "text-left"} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeInUp}
    >
      {/* Número romano decorativo — aparece sobre el título */}
      {numeral && (
        <span
          className="block font-display text-6xl font-light mb-2 leading-none select-none"
          style={{ color: "rgba(201,168,76,0.12)", fontFamily: "'Cormorant Garamond', serif" }}
        >
          {numeral}
        </span>
      )}

      {/* Línea decorativa superior */}
      <div className={`flex items-center gap-3 mb-4 ${align === "center" ? "justify-center" : ""}`}>
        <div className="h-px flex-1 max-w-[60px]" style={{ background: "rgba(201,168,76,0.4)" }} />
        <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: "#c9a84c" }}>
          AlphaDev Studios
        </span>
        <div className="h-px flex-1 max-w-[60px]" style={{ background: "rgba(201,168,76,0.4)" }} />
      </div>

      {/* Título principal con tipografía display serif */}
      <h2
        className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-4"
        style={{ color: "#f5f0e8", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        {title}
      </h2>

      {/* Divisor dorado centrado */}
      <div className={`w-16 h-0.5 mb-5 ${align === "center" ? "mx-auto" : ""}`}
        style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)" }}
      />

      {/* Subtítulo opcional */}
      {subtitle && (
        <p className="text-base md:text-lg max-w-xl mx-auto leading-relaxed" style={{ color: "#7a7265" }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeader
