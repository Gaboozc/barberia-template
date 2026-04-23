// Página de inicio — ensambla todas las secciones en orden
import { motion } from "framer-motion"
import { pageTransition } from "../styles/animations"
import Hero from "../components/sections/Hero"
import Services from "../components/sections/Services"
import Pricing from "../components/sections/Pricing"
import Gallery from "../components/sections/Gallery"
import Testimonials from "../components/sections/Testimonials"
import BookingCTA from "../components/sections/BookingCTA"

const Home = () => {
  return (
    // Contenedor de página con transición de entrada
    <motion.main
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >
      {/* Sección hero — primera impresión full screen */}
      <Hero />

      {/* Servicios destacados — 3 servicios principales */}
      <Services />

      {/* Galería de trabajos — preview con link a galería completa */}
      <Gallery />

      {/* Planes de membresía */}
      <Pricing />

      {/* Testimonios de clientes satisfechos */}
      <Testimonials />

      {/* CTA final de reserva por WhatsApp */}
      <BookingCTA />
    </motion.main>
  )
}

export default Home
