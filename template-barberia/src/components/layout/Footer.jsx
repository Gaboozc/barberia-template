// Footer de la barbería — oscuro con detalles dorados
import { Link } from "react-router-dom"
import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react"
import PlaceholderLogo from "../ui/PlaceholderLogo"
import { content } from "../../data/content"

const Footer = () => {
  return (
    // Pie de página con fondo casi negro y borde dorado superior
    <footer
      className="pt-16 pb-8"
      style={{
        background: "#080808",
        borderTop: "1px solid rgba(201,168,76,0.15)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Grid principal del footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Columna 1 — Logo y descripción */}
          <div className="lg:col-span-1">
            <PlaceholderLogo size="sm" className="mb-4" />
            <p className="text-sm leading-relaxed mb-5" style={{ color: "#5a5248" }}>
              {content.business.description}
            </p>
            {/* Links a redes sociales */}
            <div className="flex gap-3">
              {content.business.social.instagram && (
                <a
                  href={content.business.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center transition-all duration-200"
                  style={{ border: "1px solid rgba(201,168,76,0.2)", color: "#7a7265" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#c9a84c"; e.currentTarget.style.color = "#c9a84c" }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)"; e.currentTarget.style.color = "#7a7265" }}
                  aria-label="Instagram"
                >
                  <Instagram size={15} />
                </a>
              )}
              {content.business.social.facebook && (
                <a
                  href={content.business.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center transition-all duration-200"
                  style={{ border: "1px solid rgba(201,168,76,0.2)", color: "#7a7265" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#c9a84c"; e.currentTarget.style.color = "#c9a84c" }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)"; e.currentTarget.style.color = "#7a7265" }}
                  aria-label="Facebook"
                >
                  <Facebook size={15} />
                </a>
              )}
            </div>
          </div>

          {/* Columna 2 — Navegación rápida */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-5 font-medium" style={{ color: "#c9a84c" }}>
              Navegación
            </h4>
            <ul className="space-y-3">
              {content.nav.links.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: "#5a5248" }}
                    onMouseEnter={e => e.target.style.color = "#c9a84c"}
                    onMouseLeave={e => e.target.style.color = "#5a5248"}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3 — Horarios */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-5 font-medium" style={{ color: "#c9a84c" }}>
              Horarios
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Clock size={14} className="mt-0.5 shrink-0" style={{ color: "#c9a84c" }} />
                <span className="text-sm" style={{ color: "#5a5248" }}>{content.business.hours.weekdays}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={14} className="mt-0.5 shrink-0" style={{ color: "#c9a84c" }} />
                <span className="text-sm" style={{ color: "#5a5248" }}>{content.business.hours.saturday}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={14} className="mt-0.5 shrink-0" style={{ color: "#c9a84c" }} />
                <span className="text-sm" style={{ color: "#5a5248" }}>{content.business.hours.sunday}</span>
              </li>
            </ul>
          </div>

          {/* Columna 4 — Contacto */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-5 font-medium" style={{ color: "#c9a84c" }}>
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: "#c9a84c" }} />
                <span className="text-sm" style={{ color: "#5a5248" }}>
                  {content.business.address}<br />{content.business.city}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} style={{ color: "#c9a84c" }} />
                <span className="text-sm" style={{ color: "#5a5248" }}>{content.business.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} style={{ color: "#c9a84c" }} />
                <span className="text-sm" style={{ color: "#5a5248" }}>{content.business.email}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Línea divisora */}
        <div className="h-px mb-6" style={{ background: "rgba(201,168,76,0.08)" }} />

        {/* Copyright y créditos */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs" style={{ color: "#3a3530" }}>
            {content.footer.copyright}
          </p>
          <a
            href={content.footer.creditUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs transition-colors duration-200"
            style={{ color: "#3a3530" }}
            onMouseEnter={e => e.target.style.color = "#c9a84c"}
            onMouseLeave={e => e.target.style.color = "#3a3530"}
          >
            {content.footer.credit}
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
