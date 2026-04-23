// Página de reservar — información de contacto + CTA de WhatsApp prominente
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react"
import { content } from "../data/content"
import { pageTransition, staggerContainer, fadeInUp, fadeInLeft, fadeInRight, viewportOnce } from "../styles/animations"

const ReservarPage = () => {
  // URL de WhatsApp con mensaje de reserva predefinido
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(
    content.booking.whatsappMessage
  )}`

  return (
    // Página de reservar con transición de entrada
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
            Agenda tu visita
          </span>
          <h1
            className="font-display text-5xl md:text-6xl font-semibold"
            style={{ color: "#f5f0e8", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Reservar Cita
          </h1>
          <div className="w-16 h-px mx-auto mt-5" style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)" }} />
        </div>
      </div>

      {/* Sección principal de reserva */}
      <section className="py-20 md:py-28" style={{ background: "#111111" }}>
        <div className="max-w-5xl mx-auto px-4 md:px-8">

          {/* Grid de 2 columnas: instrucciones + datos de contacto */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Columna izquierda — CTA de WhatsApp con instrucciones */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInLeft}
            >
              {/* Ícono de WhatsApp grande decorativo */}
              <div
                className="w-14 h-14 flex items-center justify-center mb-6"
                style={{ background: "rgba(37,211,102,0.1)", border: "1px solid rgba(37,211,102,0.2)" }}
              >
                <MessageCircle size={24} style={{ color: "#25D366" }} />
              </div>

              <h2
                className="font-display text-3xl md:text-4xl font-semibold mb-4"
                style={{ color: "#f5f0e8", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Reserva en minutos por WhatsApp
              </h2>

              <p className="text-sm leading-relaxed mb-8" style={{ color: "#5a5248" }}>
                Sin formularios complicados. Sin esperas innecesarias. Solo escríbenos,
                dinos qué servicio quieres y te confirmamos tu cita de inmediato.
              </p>

              {/* Pasos de reserva */}
              <div className="space-y-5 mb-10">
                {[
                  { step: "01", text: "Haz clic en el botón de WhatsApp" },
                  { step: "02", text: "Dinos qué servicio te interesa y qué día prefieres" },
                  { step: "03", text: "Te confirmamos disponibilidad en menos de 10 minutos" },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    {/* Número de paso con estilo dorado */}
                    <span
                      className="font-display text-2xl font-light leading-none mt-0.5"
                      style={{ color: "rgba(201,168,76,0.4)", fontFamily: "'Cormorant Garamond', serif", minWidth: "2rem" }}
                    >
                      {item.step}
                    </span>
                    <p className="text-sm leading-relaxed" style={{ color: "#7a7265" }}>
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Botón de WhatsApp principal */}
              <motion.a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-widest uppercase font-medium w-full justify-center"
                style={{ background: "#25D366", color: "#ffffff" }}
                whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(37,211,102,0.3)" }}
                whileTap={{ scale: 0.97 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                {content.booking.cta}
              </motion.a>

              {/* Nota de respuesta rápida */}
              <p className="text-center text-xs mt-4" style={{ color: "#3a3530" }}>
                {content.booking.note}
              </p>
            </motion.div>

            {/* Columna derecha — datos de contacto y horarios */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInRight}
              className="space-y-6"
            >

              {/* Card de datos de contacto */}
              <div
                className="p-8"
                style={{ background: "#0d0d0d", border: "1px solid rgba(201,168,76,0.1)" }}
              >
                <h3
                  className="font-display text-xl font-semibold mb-6"
                  style={{ color: "#f5f0e8", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Encuéntranos
                </h3>

                <div className="space-y-5">
                  {/* Dirección */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 flex items-center justify-center shrink-0" style={{ background: "rgba(201,168,76,0.08)" }}>
                      <MapPin size={14} style={{ color: "#c9a84c" }} />
                    </div>
                    <div>
                      <p className="text-xs tracking-wider uppercase mb-1" style={{ color: "#3a3530" }}>Dirección</p>
                      <p className="text-sm" style={{ color: "#7a7265" }}>
                        {content.business.address}<br />{content.business.city}
                      </p>
                    </div>
                  </div>

                  {/* Teléfono */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 flex items-center justify-center shrink-0" style={{ background: "rgba(201,168,76,0.08)" }}>
                      <Phone size={14} style={{ color: "#c9a84c" }} />
                    </div>
                    <div>
                      <p className="text-xs tracking-wider uppercase mb-1" style={{ color: "#3a3530" }}>Teléfono</p>
                      <p className="text-sm" style={{ color: "#7a7265" }}>{content.business.phone}</p>
                    </div>
                  </div>

                  {/* Correo */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 flex items-center justify-center shrink-0" style={{ background: "rgba(201,168,76,0.08)" }}>
                      <Mail size={14} style={{ color: "#c9a84c" }} />
                    </div>
                    <div>
                      <p className="text-xs tracking-wider uppercase mb-1" style={{ color: "#3a3530" }}>Correo</p>
                      <p className="text-sm" style={{ color: "#7a7265" }}>{content.business.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card de horarios */}
              <div
                className="p-8"
                style={{ background: "#0d0d0d", border: "1px solid rgba(201,168,76,0.1)" }}
              >
                <h3
                  className="font-display text-xl font-semibold mb-6"
                  style={{ color: "#f5f0e8", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Horarios de Atención
                </h3>

                <div className="space-y-3">
                  {[
                    { label: "Lunes — Viernes", value: content.business.hours.weekdays.split(": ")[1] ?? content.business.hours.weekdays },
                    { label: "Sábado", value: content.business.hours.saturday.split(": ")[1] ?? content.business.hours.saturday },
                    { label: "Domingo", value: content.business.hours.sunday },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between py-3"
                      style={{ borderBottom: "1px solid rgba(201,168,76,0.06)" }}
                    >
                      <div className="flex items-center gap-2">
                        <Clock size={12} style={{ color: "#c9a84c" }} />
                        <span className="text-xs tracking-wide" style={{ color: "#5a5248" }}>{item.label}</span>
                      </div>
                      <span className="text-xs font-medium" style={{ color: "#7a7265" }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </section>

    </motion.div>
  )
}

export default ReservarPage
