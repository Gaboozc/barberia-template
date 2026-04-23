// Componente de logo placeholder — muestra "Tu Logo Aquí" con estilo de barbería
import { motion } from "framer-motion"

const PlaceholderLogo = ({ className = "", size = "md" }) => {
  // Tamaños disponibles para el logo
  const sizes = {
    sm: { text: "text-lg", sub: "text-[9px]", icon: 28 },
    md: { text: "text-xl", sub: "text-[10px]", icon: 34 },
    lg: { text: "text-2xl", sub: "text-[11px]", icon: 42 },
  }
  const s = sizes[size] || sizes.md

  return (
    // Contenedor principal con hover sutil
    <motion.div
      className={`inline-flex items-center gap-2.5 cursor-default select-none ${className}`}
      whileHover={{ opacity: 0.9 }}
      transition={{ duration: 0.2 }}
    >
      {/* Ícono SVG de navaja estilizada — símbolo clásico de barbería */}
      <svg width={s.icon} height={s.icon} viewBox="0 0 44 44" fill="none">
        {/* Rombo exterior con borde dorado */}
        <rect
          x="6" y="6" width="32" height="32"
          rx="4"
          stroke="#c9a84c"
          strokeWidth="1.5"
          transform="rotate(45 22 22)"
          fill="rgba(201,168,76,0.08)"
        />
        {/* Línea vertical de navaja */}
        <line x1="22" y1="10" x2="22" y2="34" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" />
        {/* Hoja de la navaja — lado izquierdo */}
        <path d="M22 14 L14 22 L22 26 Z" fill="#c9a84c" opacity="0.8" />
        {/* Mango de la navaja — lado derecho */}
        <path d="M22 14 L30 18 L22 26 Z" fill="#c9a84c" opacity="0.4" />
      </svg>

      {/* Texto del logo con tipografía display */}
      <div className="flex flex-col leading-none">
        {/* Nombre placeholder en mayúsculas con serif */}
        <span
          className={`${s.text} font-display font-semibold tracking-widest uppercase`}
          style={{ color: "#f5f0e8", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Tu Logo
        </span>
        {/* Subtexto dorado indicador */}
        <span
          className={`${s.sub} tracking-[0.2em] uppercase`}
          style={{ color: "#c9a84c" }}
        >
          · barbería ·
        </span>
      </div>
    </motion.div>
  )
}

export default PlaceholderLogo
