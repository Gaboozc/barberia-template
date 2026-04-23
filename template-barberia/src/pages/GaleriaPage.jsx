// Página de galería — grid completo de imágenes con efecto hover
import { motion } from "framer-motion"
import BookingCTA from "../components/sections/BookingCTA"
import { content } from "../data/content"
import { pageTransition, staggerContainer, fadeIn, viewportOnce } from "../styles/animations"

const GaleriaPage = () => {
  return (
    // Página de galería con transición de entrada
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >

      {/* Header de página */}
      <div
        className="relative pt-32 pb-16 text-center overflow-hidden"
        style={{ background: "#0d0d0d", borderBottom: "1px solid rgba(201,168,76,0.1)" }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle, #c9a84c 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
        <div className="relative z-10">
          <span className="text-[10px] tracking-[0.3em] uppercase block mb-3" style={{ color: "#c9a84c" }}>
            Nuestro trabajo
          </span>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "#f5f0e8", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Galería
          </h1>
          <div className="w-16 h-px mx-auto mt-5" style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)" }} />
        </div>
      </div>

      {/* Grid completo de galería */}
      <section className="py-16 md:py-24" style={{ background: "#111111" }}>
        <div className="max-w-6xl mx-auto px-4 md:px-8">

          {/* Subtítulo de sección */}
          <motion.p
            className="text-center text-sm mb-12"
            style={{ color: "#5a5248" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {content.gallery.sectionSubtitle}
          </motion.p>

          {/* Grid masonry simulado — 3 columnas con alturas variadas */}
          <motion.div
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {content.gallery.images.map((img, i) => (
              <motion.div
                key={img.id}
                variants={fadeIn}
                className="break-inside-avoid overflow-hidden group relative cursor-pointer"
                style={{ marginBottom: "1rem" }}
              >
                {/* Imagen con zoom en hover */}
                <motion.img
                  src={img.url}
                  alt={img.alt}
                  className="w-full object-cover block"
                  // Altura variable para efecto masonry orgánico
                  style={{ height: i % 3 === 0 ? "320px" : i % 3 === 1 ? "240px" : "280px" }}
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.5 }}
                />

                {/* Overlay con número de imagen en hover */}
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(0,0,0,0.5)" }}
                >
                  <span
                    className="font-display text-4xl font-light"
                    style={{ color: "rgba(201,168,76,0.8)", fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Línea dorada inferior — aparece en hover */}
                <div
                  className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: "#c9a84c" }}
                />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* CTA al final */}
      <BookingCTA />

    </motion.div>
  )
}

export default GaleriaPage
