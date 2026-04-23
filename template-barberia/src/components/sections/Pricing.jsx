// Sección de planes de membresía — 3 columnas con el plan central destacado
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import SectionHeader from "../ui/SectionHeader"
import { content } from "../../data/content"
import { staggerContainer, scaleIn, viewportOnce } from "../../styles/animations"

const Pricing = () => {
  return (
    // Sección de precios con fondo base más oscuro
    <section className="py-24 md:py-32" style={{ background: "#0d0d0d" }}>
      <div className="max-w-5xl mx-auto px-4 md:px-8">

        {/* Encabezado de la sección */}
        <SectionHeader
          title={content.pricing.sectionTitle}
          subtitle={content.pricing.sectionSubtitle}
        />

        {/* Grid de cards de planes */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {content.pricing.plans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={scaleIn}
              className="relative p-8"
              style={{
                // El plan destacado tiene borde dorado y fondo ligeramente más claro
                background: plan.featured ? "#161610" : "#111111",
                border: plan.featured
                  ? "1px solid rgba(201,168,76,0.5)"
                  : "1px solid rgba(201,168,76,0.08)",
                // El plan central se eleva visualmente
                transform: plan.featured ? "translateY(-8px)" : "none",
                boxShadow: plan.featured ? "0 20px 60px rgba(0,0,0,0.5)" : "none",
              }}
            >
              {/* Badge "Más popular" solo en el plan destacado */}
              {plan.featured && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-[10px] tracking-widest uppercase whitespace-nowrap"
                  style={{ background: "#c9a84c", color: "#0d0d0d" }}
                >
                  Más popular
                </div>
              )}

              {/* Nombre del plan */}
              <div className="mb-1">
                <span
                  className="text-xs tracking-[0.2em] uppercase"
                  style={{ color: "#c9a84c" }}
                >
                  Plan
                </span>
              </div>
              <h3
                className="font-display text-3xl font-semibold mb-2"
                style={{ color: "#f5f0e8", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                {plan.name}
              </h3>

              {/* Descripción corta */}
              <p className="text-sm mb-6" style={{ color: "#5a5248" }}>
                {plan.description}
              </p>

              {/* Precio con separador */}
              <div
                className="flex items-baseline gap-1 mb-6 pb-6"
                style={{ borderBottom: "1px solid rgba(201,168,76,0.1)" }}
              >
                <span
                  className="font-display text-5xl font-light"
                  style={{ color: plan.featured ? "#c9a84c" : "#f5f0e8", fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {plan.price}
                </span>
                <span className="text-sm" style={{ color: "#5a5248" }}>{plan.period}</span>
              </div>

              {/* Lista de características incluidas */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    {/* Ícono de check dorado */}
                    <Check
                      size={14}
                      className="mt-0.5 shrink-0"
                      style={{ color: "#c9a84c" }}
                    />
                    <span className="text-sm" style={{ color: "#7a7265" }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Botón de CTA del plan */}
              <button
                className="w-full py-3.5 text-xs tracking-widest uppercase font-medium transition-all duration-300"
                style={
                  plan.featured
                    ? { background: "#c9a84c", color: "#0d0d0d" }
                    : { border: "1px solid rgba(201,168,76,0.3)", color: "#c9a84c", background: "transparent" }
                }
                onMouseEnter={e => {
                  if (plan.featured) {
                    e.currentTarget.style.background = "#a8873a"
                  } else {
                    e.currentTarget.style.borderColor = "#c9a84c"
                    e.currentTarget.style.background = "rgba(201,168,76,0.08)"
                  }
                }}
                onMouseLeave={e => {
                  if (plan.featured) {
                    e.currentTarget.style.background = "#c9a84c"
                  } else {
                    e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"
                    e.currentTarget.style.background = "transparent"
                  }
                }}
              >
                {plan.cta}
              </button>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default Pricing
