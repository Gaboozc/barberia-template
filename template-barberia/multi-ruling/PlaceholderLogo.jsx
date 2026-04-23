// Componente de logo placeholder reutilizable para todos los templates
import { motion } from "framer-motion"

// Variantes de tamaño predefinidas
const sizes = {
  sm: { width: 120, height: 40, fontSize: "11px", iconSize: 22 },
  md: { width: 160, height: 52, fontSize: "13px", iconSize: 28 },
  lg: { width: 200, height: 64, fontSize: "15px", iconSize: 34 },
}

const PlaceholderLogo = ({
  // Texto que aparece debajo del ícono
  text = "Tu Logo Aquí",
  // Tamaño del componente: sm | md | lg
  size = "md",
  // Color principal del logo
  color = "#ffffff",
  // Color de acento (borde y detalles)
  accentColor = "#e94560",
  // Clase adicional de Tailwind
  className = "",
}) => {
  // Obtener dimensiones según el tamaño seleccionado
  const { width, height, fontSize, iconSize } = sizes[size] || sizes.md

  return (
    // Contenedor principal con animación de hover sutil
    <motion.div
      className={`inline-flex items-center gap-2 cursor-default select-none ${className}`}
      whileHover={{ opacity: 0.85 }}
      transition={{ duration: 0.2 }}
      role="img"
      aria-label={text}
    >
      {/* Ícono SVG abstracto que representa un logo genérico */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Fondo con borde de acento */}
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="8"
          stroke={accentColor}
          strokeWidth="2"
          fill="none"
        />
        {/* Forma abstracta interior — letra A estilizada */}
        <path
          d="M20 8 L32 32 H26 L20 18 L14 32 H8 Z"
          fill={color}
          opacity="0.9"
        />
        {/* Barra horizontal de la A */}
        <rect x="12" y="24" width="16" height="2.5" rx="1.25" fill={accentColor} />
      </svg>

      {/* Texto del placeholder con tipografía neutral */}
      <div className="flex flex-col leading-tight">
        {/* Nombre del negocio placeholder */}
        <span
          style={{
            fontSize,
            color,
            fontWeight: 700,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            fontFamily: "inherit",
          }}
        >
          {text}
        </span>
        {/* Subtexto indicador de placeholder */}
        <span
          style={{
            fontSize: "9px",
            color: accentColor,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: 0.8,
          }}
        >
          · tu marca aquí ·
        </span>
      </div>
    </motion.div>
  )
}

export default PlaceholderLogo
