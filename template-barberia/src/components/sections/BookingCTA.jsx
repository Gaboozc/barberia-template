// Sección CTA final de reserva — llamada a acción con WhatsApp
import { motion } from "framer-motion"
import { content } from "../../data/content"
import { fadeInUp, heroTitle, staggerSlow, viewportOnce } from "../../styles/animations"

const BookingCTA = () => {
  // Construir URL de WhatsApp con mensaje del negocio
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(
    content.booking.whatsappMessage
  )}`

  return (
    // Sección CTA con imagen de fondo y overlay oscuro intenso
    <section className="relative py-32 overflow-hidden">

      {/* Imagen de fondo — usa la misma del hero para consistencia */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1600&q=80"
          alt="Barbero en acción"
          className="w-full h-full object-cover"
        />
        {/* Overlay muy oscuro para que el texto sea el protagonista */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(5,5,5,0.88)" }}
        />
        {/* Línea dorada decorativa horizontal */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)" }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)" }}
        />
      </div>

      {/* Patrón de rombos decorativo en fondo */}
      <div
        className="absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, #c9a84c 0, #c9a84c 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Contenido principal del CTA */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerSlow}
        >

          {/* Decoración superior — líneas y texto */}
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12" style={{ background: "rgba(201,168,76,0.4)" }} />
            <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: "#c9a84c" }}>
              Reservaciones
            </span>
            <div className="h-px w-12" style={{ background: "rgba(201,168,76,0.4)" }} />
          </motion.div>

          {/* Titular principal del CTA */}
          <motion.h2
            variants={heroTitle}
            className="font-display font-semibold mb-4 leading-tight"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              color: "#f5f0e8",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
            }}
          >
            {content.booking.headline}
          </motion.h2>

          {/* Divisor dorado centrado */}
          <motion.div
            variants={fadeInUp}
            className="w-16 h-px mx-auto mb-6"
            style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)" }}
          />

          {/* Subtítulo del CTA */}
          <motion.p
            variants={fadeInUp}
            className="text-base md:text-lg mb-10 leading-relaxed"
            style={{ color: "rgba(245,240,232,0.5)", fontWeight: 300 }}
          >
            {content.booking.subheadline}
          </motion.p>

          {/* Botón principal de WhatsApp */}
          <motion.a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            variants={fadeInUp}
            className="inline-flex items-center gap-3 px-10 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300"
            style={{ background: "#25D366", color: "#ffffff" }}
            whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(37,211,102,0.4)" }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Ícono de WhatsApp inline */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            {content.booking.cta}
          </motion.a>

          {/* Nota de tiempo de respuesta */}
          <motion.p
            variants={fadeInUp}
            className="mt-5 text-xs tracking-wider"
            style={{ color: "rgba(245,240,232,0.25)" }}
          >
            {content.booking.note}
          </motion.p>

        </motion.div>
      </div>
    </section>
  )
}

export default BookingCTA
