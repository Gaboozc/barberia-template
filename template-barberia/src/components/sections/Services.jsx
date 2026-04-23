// Sección de servicios — grid de cards con numerales romanos y precios
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Clock, ArrowRight } from "lucide-react"
import SectionHeader from "../ui/SectionHeader"
import { content } from "../../data/content"
import { staggerContainer, fadeInUp, scaleIn, cardHover, viewportOnce } from "../../styles/animations"

const Services = () => {
  // Mostrar solo los primeros 3 servicios en la home
  const featured = content.services.items.slice(0, 3)

  return (
    // Sección de servicios con fondo alterno y patrón sutil
    <section
      className="py-24 md:py-32 pattern-bg"
      style={{ background: "#111111" }}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Encabezado de la sección */}
        <SectionHeader
          title={content.services.sectionTitle}
          subtitle={content.services.sectionSubtitle}
        />

        {/* Grid de cards de servicios */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {featured.map((service) => (
            <motion.div
              key={service.id}
              variants={scaleIn}
              whileHover={cardHover}
              className="relative overflow-hidden group cursor-default"
              style={{
                background: "#0d0d0d",
                border: "1px solid rgba(201,168,76,0.1)",
              }}
            >
              {/* Imagen del servicio con overlay y zoom en hover */}
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
                {/* Overlay degradado sobre la imagen */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(13,13,13,0.9))" }}
                />
                {/* Numeral romano en esquina superior izquierda */}
                <span
                  className="absolute top-4 left-4 font-display text-4xl font-light"
                  style={{
                    color: "rgba(201,168,76,0.4)",
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  {service.numeral}
                </span>
                {/* Badge "Más popular" para el servicio destacado */}
                {service.featured && (
                  <span
                    className="absolute top-4 right-4 text-[10px] tracking-widest uppercase px-3 py-1"
                    style={{ background: "#c9a84c", color: "#0d0d0d" }}
                  >
                    Popular
                  </span>
                )}
              </div>

              {/* Contenido de texto de la card */}
              <div className="p-6">
                {/* Título del servicio */}
                <h3
                  className="font-display text-xl font-semibold mb-2"
                  style={{ color: "#f5f0e8", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {service.title}
                </h3>

                {/* Descripción del servicio */}
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#5a5248" }}>
                  {service.description}
                </p>

                {/* Fila inferior: duración y precio */}
                <div
                  className="flex items-center justify-between pt-4"
                  style={{ borderTop: "1px solid rgba(201,168,76,0.1)" }}
                >
                  {/* Duración estimada */}
                  <div className="flex items-center gap-1.5">
                    <Clock size={13} style={{ color: "#7a7265" }} />
                    <span className="text-xs" style={{ color: "#7a7265" }}>{service.duration}</span>
                  </div>
                  {/* Precio del servicio */}
                  <span
                    className="font-display text-xl font-semibold"
                    style={{ color: "#c9a84c", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {service.price}
                  </span>
                </div>
              </div>

              {/* Línea de acento dorado en la parte inferior — visible en hover */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background: "#c9a84c" }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Link a la página completa de servicios */}
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
        >
          <Link
            to="/servicios"
            className="inline-flex items-center gap-2 text-sm tracking-widest uppercase transition-colors duration-200"
            style={{ color: "#c9a84c" }}
            onMouseEnter={e => e.currentTarget.style.color = "#e8d5a3"}
            onMouseLeave={e => e.currentTarget.style.color = "#c9a84c"}
          >
            Ver todos los servicios
            <ArrowRight size={14} />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}

export default Services
