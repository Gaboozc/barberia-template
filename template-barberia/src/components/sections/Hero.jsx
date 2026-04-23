// Sección hero de la barbería — full screen con imagen de fondo dramática
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ChevronDown } from "lucide-react"
import { content } from "../../data/content"
import { heroTitle, heroSubtitle, heroCTA, fadeIn, staggerSlow } from "../../styles/animations"

const Hero = () => {
  return (
    // Sección hero de altura completa con imagen de fondo
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Imagen de fondo con overlay oscuro gradiente */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      >
        <img
          src={content.hero.backgroundImage}
          alt="Interior de la barbería"
          className="w-full h-full object-cover"
        />
        {/* Overlay con gradiente oscuro para legibilidad del texto */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(105deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.3) 100%)",
          }}
        />
      </motion.div>

      {/* Línea diagonal decorativa — elemento visual distintivo */}
      <div
        className="absolute inset-y-0 right-[35%] w-px hidden lg:block"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.3), transparent)",
          transform: "skewX(-15deg)",
        }}
      />

      {/* Patrón de puntos sutil en esquina derecha */}
      <div
        className="absolute bottom-0 right-0 w-64 h-64 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle, #c9a84c 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Contenido principal del hero */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 w-full pt-20">
        <motion.div
          className="max-w-2xl"
          initial="hidden"
          animate="visible"
          variants={staggerSlow}
        >

          {/* Badge de presentación */}
          <motion.div variants={fadeIn} className="flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: "#c9a84c" }} />
            <span
              className="text-xs tracking-[0.25em] uppercase"
              style={{ color: "#c9a84c", fontFamily: "'Barlow', sans-serif" }}
            >
              {content.hero.badge}
            </span>
          </motion.div>

          {/* Título principal con tipografía serif dramática */}
          <motion.h1
            variants={heroTitle}
            className="font-display font-semibold mb-6 leading-tight"
            style={{
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              color: "#f5f0e8",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              whiteSpace: "pre-line",
            }}
          >
            {content.hero.headline}
          </motion.h1>

          {/* Línea divisora dorada */}
          <motion.div
            variants={heroSubtitle}
            className="w-20 h-0.5 mb-6"
            style={{ background: "linear-gradient(90deg, #c9a84c, transparent)" }}
          />

          {/* Subtítulo descriptivo */}
          <motion.p
            variants={heroSubtitle}
            className="text-base md:text-lg leading-relaxed mb-10 max-w-lg"
            style={{ color: "rgba(245,240,232,0.65)", fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
          >
            {content.hero.subheadline}
          </motion.p>

          {/* Botones de CTA */}
          <motion.div variants={heroCTA} className="flex flex-col sm:flex-row gap-4">
            {/* CTA primario — fondo dorado sólido */}
            <Link
              to="/reservar"
              className="inline-flex items-center justify-center px-8 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300"
              style={{
                background: "#c9a84c",
                color: "#0d0d0d",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "#a8873a"}
              onMouseLeave={e => e.currentTarget.style.background = "#c9a84c"}
            >
              {content.hero.cta.primary}
            </Link>

            {/* CTA secundario — solo borde */}
            <Link
              to="/servicios"
              className="inline-flex items-center justify-center px-8 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300"
              style={{
                border: "1px solid rgba(245,240,232,0.3)",
                color: "#f5f0e8",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "#c9a84c"
                e.currentTarget.style.color = "#c9a84c"
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(245,240,232,0.3)"
                e.currentTarget.style.color = "#f5f0e8"
              }}
            >
              {content.hero.cta.secondary}
            </Link>
          </motion.div>

          {/* Stats de credibilidad */}
          <motion.div
            variants={heroCTA}
            className="flex flex-wrap gap-8 mt-14 pt-10"
            style={{ borderTop: "1px solid rgba(201,168,76,0.15)" }}
          >
            {content.hero.stats.map((stat, i) => (
              <div key={i}>
                <div
                  className="font-display text-3xl font-semibold mb-1"
                  style={{ color: "#c9a84c", fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {stat.value}
                </div>
                <div className="text-xs tracking-wider uppercase" style={{ color: "rgba(245,240,232,0.4)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </div>

      {/* Indicador de scroll — flecha animada en la parte inferior */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={20} style={{ color: "rgba(201,168,76,0.5)" }} />
      </motion.div>

    </section>
  )
}

export default Hero
