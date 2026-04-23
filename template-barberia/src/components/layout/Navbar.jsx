// Navbar de la barbería — transparente en top, sólida al hacer scroll
import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import PlaceholderLogo from "../ui/PlaceholderLogo"
import { content } from "../../data/content"

const Navbar = () => {
  // Estado para controlar si el navbar tiene fondo sólido (al hacer scroll)
  const [scrolled, setScrolled] = useState(false)
  // Estado para controlar la apertura del menú móvil
  const [menuOpen, setMenuOpen] = useState(false)
  // Obtener la ruta actual para marcar el link activo
  const location = useLocation()

  // Listener de scroll para cambiar el estilo del navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Cerrar menú móvil al cambiar de ruta
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      {/* Navbar principal — posición fija con transición de fondo */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(13,13,13,0.97)"
            : "linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,0.1)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Logo del negocio */}
            <Link to="/" className="z-10">
              <PlaceholderLogo size="sm" />
            </Link>

            {/* Links de navegación — solo visibles en desktop */}
            <div className="hidden md:flex items-center gap-8">
              {content.nav.links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="relative text-sm tracking-widest uppercase transition-colors duration-200"
                  style={{
                    color: location.pathname === link.href ? "#c9a84c" : "#a09880",
                    fontFamily: "'Barlow', sans-serif",
                    fontWeight: 500,
                  }}
                >
                  {link.label}
                  {/* Línea activa bajo el link actual */}
                  {location.pathname === link.href && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-px"
                      style={{ background: "#c9a84c" }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA de reserva — desktop */}
            <div className="hidden md:block">
              <Link
                to="/reservar"
                className="px-5 py-2.5 text-xs tracking-widest uppercase font-medium transition-all duration-200"
                style={{
                  border: "1px solid #c9a84c",
                  color: "#c9a84c",
                  background: "transparent",
                }}
                onMouseEnter={e => {
                  e.target.style.background = "#c9a84c"
                  e.target.style.color = "#0d0d0d"
                }}
                onMouseLeave={e => {
                  e.target.style.background = "transparent"
                  e.target.style.color = "#c9a84c"
                }}
              >
                {content.nav.ctaText}
              </Link>
            </div>

            {/* Botón hamburguesa — solo móvil */}
            <button
              className="md:hidden z-10 p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menú"
              style={{ color: "#f5f0e8" }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>
        </div>
      </motion.nav>

      {/* Menú móvil — panel deslizante desde arriba */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-8"
            style={{ background: "rgba(10,10,10,0.98)", backdropFilter: "blur(20px)" }}
          >
            {/* Links del menú móvil */}
            {content.nav.links.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  to={link.href}
                  className="text-3xl font-display font-light tracking-wider"
                  style={{
                    color: location.pathname === link.href ? "#c9a84c" : "#f5f0e8",
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                  }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            {/* CTA en menú móvil */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-4"
            >
              <Link
                to="/reservar"
                className="px-8 py-3 text-sm tracking-widest uppercase"
                style={{ border: "1px solid #c9a84c", color: "#c9a84c" }}
              >
                {content.nav.ctaText}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
