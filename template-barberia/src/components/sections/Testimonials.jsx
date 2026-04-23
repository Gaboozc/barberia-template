// Sección de testimonios — cards con rating de estrellas y foto de avatar
import { motion } from "framer-motion"
import { Star } from "lucide-react"
import SectionHeader from "../ui/SectionHeader"
import { content } from "../../data/content"
import { staggerContainer, fadeInUp, viewportOnce } from "../../styles/animations"

const Testimonials = () => {
  return (
    // Sección de testimonios con fondo base
    <section className="py-24 md:py-32" style={{ background: "#0d0d0d" }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Encabezado de la sección */}
        <SectionHeader title={content.testimonials.sectionTitle} />

        {/* Grid de cards de testimonios */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {content.testimonials.items.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              className="p-8 relative"
              style={{
                background: "#111111",
                border: "1px solid rgba(201,168,76,0.08)",
              }}
            >
              {/* Comilla decorativa grande en el fondo */}
              <span
                className="absolute top-4 right-6 font-display text-7xl leading-none select-none pointer-events-none"
                style={{
                  color: "rgba(201,168,76,0.07)",
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                }}
              >
                "
              </span>

              {/* Estrellas de rating */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} size={12} fill="#c9a84c" style={{ color: "#c9a84c" }} />
                ))}
              </div>

              {/* Texto del testimonio */}
              <p className="text-sm leading-relaxed mb-6 relative z-10" style={{ color: "#7a7265" }}>
                "{item.text}"
              </p>

              {/* Línea divisora */}
              <div className="h-px mb-5" style={{ background: "rgba(201,168,76,0.08)" }} />

              {/* Información del cliente */}
              <div className="flex items-center gap-3">
                {/* Avatar circular del cliente */}
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover"
                  style={{ border: "1px solid rgba(201,168,76,0.2)" }}
                />
                <div>
                  {/* Nombre del cliente */}
                  <div className="text-sm font-medium" style={{ color: "#f5f0e8" }}>
                    {item.name}
                  </div>
                  {/* Rol o descripción del cliente */}
                  <div className="text-xs" style={{ color: "#4a4540" }}>
                    {item.role}
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default Testimonials
