// Página de servicios — lista completa de todos los servicios con precios
import { motion } from "framer-motion"
import { Clock } from "lucide-react"
import { Link } from "react-router-dom"
import SectionHeader from "../components/ui/SectionHeader"
import BookingCTA from "../components/sections/BookingCTA"
import { content } from "../data/content"
import { pageTransition, staggerContainer, scaleIn, fadeInUp, viewportOnce } from "../styles/animations"

const ServiciosPage = () => {
  return (
    // Página de servicios con transición de entrada
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >

      {/* Header de la página — banner oscuro con título */}
      <div
        className="relative pt-32 pb-16 text-center overflow-hidden"
        style={{ background: "#0d0d0d", borderBottom: "1px solid rgba(201,168,76,0.1)" }}
      >
        {/* Patrón decorativo de fondo */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle, #c9a84c 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
        <div className="relative z-10">
          <span className="text-[10px] tracking-[0.3em] uppercase block mb-3" style={{ color: "#c9a84c" }}>
            Lo que hacemos
          </span>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "#f5f0e8", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Servicios
          </h1>
          <div className="w-16 h-px mx-auto mt-5" style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)" }} />
        </div>
      </div>

      {/* Lista completa de servicios */}
      <section className="py-20 md:py-28" style={{ background: "#111111" }}>
        <div className="max-w-6xl mx-auto px-4 md:px-8">

          {/* Grid de todos los servicios — 2 columnas en desktop */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {content.services.items.map((service) => (
              <motion.div
                key={service.id}
                variants={scaleIn}
                className="flex gap-5 p-6 group"
                style={{
                  background: "#0d0d0d",
                  border: service.featured
                    ? "1px solid rgba(201,168,76,0.3)"
                    : "1px solid rgba(201,168,76,0.08)",
                }}
              >
                {/* Imagen del servicio cuadrada */}
                <div className="w-24 h-24 shrink-0 overflow-hidden">
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  />
                </div>

                {/* Contenido de texto */}
                <div className="flex-1 min-w-0">
                  {/* Fila superior: numeral y badge popular */}
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="font-display text-2xl font-light"
                      style={{ color: "rgba(201,168,76,0.25)", fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {service.numeral}
                    </span>
                    {service.featured && (
                      <span
                        className="text-[9px] tracking-widest uppercase px-2 py-0.5"
                        style={{ background: "rgba(201,168,76,0.15)", color: "#c9a84c" }}
                      >
                        Popular
                      </span>
                    )}
                  </div>

                  {/* Título del servicio */}
                  <h3
                    className="font-display text-xl font-semibold mb-1"
                    style={{ color: "#f5f0e8", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {service.title}
                  </h3>

                  {/* Descripción */}
                  <p className="text-xs leading-relaxed mb-3" style={{ color: "#5a5248" }}>
                    {service.description}
                  </p>

                  {/* Fila inferior: duración y precio */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Clock size={11} style={{ color: "#4a4540" }} />
                      <span className="text-xs" style={{ color: "#4a4540" }}>{service.duration}</span>
                    </div>
                    <span
                      className="font-display text-xl"
                      style={{ color: "#c9a84c", fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {service.price}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Nota informativa debajo de la lista */}
          <motion.p
            className="text-center text-xs mt-10"
            style={{ color: "#3a3530" }}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInUp}
          >
            Los precios pueden variar según la longitud y tipo de cabello. Consulta disponibilidad por WhatsApp.
          </motion.p>

        </div>
      </section>

      {/* CTA de reserva al final de la página */}
      <BookingCTA />

    </motion.div>
  )
}

export default ServiciosPage
