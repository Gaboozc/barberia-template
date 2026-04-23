// Componente raíz de la aplicación — configura el router y el layout base
import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import WhatsAppButton from "./components/layout/WhatsAppButton"
import Home from "./pages/Home"
import ServiciosPage from "./pages/ServiciosPage"
import GaleriaPage from "./pages/GaleriaPage"
import ReservarPage from "./pages/ReservarPage"

const App = () => {
  // Hook de ubicación necesario para AnimatePresence en transiciones de página
  const location = useLocation()

  return (
    // Contenedor principal de la aplicación
    <div className="min-h-screen" style={{ background: "#0d0d0d" }}>

      {/* Barra de navegación fija — visible en todas las páginas */}
      <Navbar />

      {/* AnimatePresence habilita animaciones de entrada/salida entre rutas */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Ruta de inicio */}
          <Route path="/" element={<Home />} />

          {/* Ruta de servicios completos */}
          <Route path="/servicios" element={<ServiciosPage />} />

          {/* Ruta de galería */}
          <Route path="/galeria" element={<GaleriaPage />} />

          {/* Ruta de reservar cita */}
          <Route path="/reservar" element={<ReservarPage />} />
        </Routes>
      </AnimatePresence>

      {/* Pie de página — visible en todas las páginas */}
      <Footer />

      {/* Botón flotante de WhatsApp — siempre visible */}
      <WhatsAppButton />

    </div>
  )
}

export default App
