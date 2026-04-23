// Sección de galería — grid asimétrico estilo magazine
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import SectionHeader from "../ui/SectionHeader"
import { content } from "../../data/content"
import { staggerContainer, fadeIn, fadeInUp, viewportOnce } from "../../styles/animations"

const Gallery = () => {
  // Mostrar solo las primeras 5 imágenes en la home
  const preview = content.gallery.images.slice(0, 5)

  return (
    // Sección de galería con fondo alterno
    <section className="py-24 md:py-32" style={{ background: "#111111" }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Encabezado de la sección */}
        <SectionHeader
          title={content.gallery.sectionTitle}
          subtitle={content.gallery.sectionSubtitle}
        />

        {/* Grid asimétrico de galería — 2 columnas con alturas variadas */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {/* Imagen principal — ocupa 2 filas en la primera columna */}
          <motion.div
            variants={fadeIn}
            className="row-span-2 overflow-hidden group cursor-pointer"
            style={{ gridRow: "span 2" }}
          >
            <div className="relative h-full min-h-[300px] md:min-h-[400px] overflow-hidden">
              <motion.img
                src={preview[0]?.url}
                alt={preview[0]?.alt}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.6 }}
              />
              {/* Overlay en hover con gradiente */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }}
              />
            </div>
          </motion.div>

          {/* Imágenes secundarias — 4 en grid de 2x2 en columnas 2 y 3 */}
          {preview.slice(1).map((img, i) => (
            <motion.div
              key={img.id}
              variants={fadeIn}
              className="overflow-hidden group cursor-pointer"
            >
              <div className="relative h-40 md:h-48 overflow-hidden">
                <motion.img
                  src={img.url}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
                {/* Overlay sutil en hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(201,168,76,0.1)" }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Link a la galería completa */}
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
        >
          <Link
            to="/galeria"
            className="inline-flex items-center gap-2 text-sm tracking-widest uppercase transition-colors duration-200"
            style={{ color: "#c9a84c" }}
            onMouseEnter={e => e.currentTarget.style.color = "#e8d5a3"}
            onMouseLeave={e => e.currentTarget.style.color = "#c9a84c"}
          >
            Ver galería completa
            <ArrowRight size={14} />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}

export default Gallery
