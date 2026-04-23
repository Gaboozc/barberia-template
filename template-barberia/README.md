# Template Barbería — AlphaDev Studios

Template de sitio web premium para barberías y salones de caballeros.
Estética **Old Money Barber**: oscuro, elegante, masculino.

---

## 🚀 Inicio rápido

```bash
npm install
npm run dev
```

Abre `http://localhost:5173` en tu navegador.

## 📦 Build de producción

```bash
npm run build
npm run preview
```

Los archivos listos para deploy quedan en `/dist`.

---

## 🛠️ Stack

| Tecnología | Versión | Uso |
|---|---|---|
| React | 18 | Framework UI |
| Vite | 5 | Build tool |
| Tailwind CSS | 3 | Estilos utilitarios |
| Framer Motion | 11 | Animaciones |
| React Router DOM | 6 | Navegación entre páginas |
| Lucide React | latest | Íconos |

**Node.js requerido:** v18 o superior

---

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── layout/         # Navbar, Footer, WhatsAppButton
│   ├── ui/             # PlaceholderLogo, SectionHeader
│   └── sections/       # Hero, Services, Pricing, Gallery, Testimonials, BookingCTA
├── pages/              # Home, ServiciosPage, GaleriaPage, ReservarPage
├── data/
│   └── content.js      # ← TODO el texto editable está aquí
└── styles/
    ├── theme.js         # ← Colores y tipografía
    └── animations.js    # Variantes de Framer Motion
```

---

## ✏️ Personalización

Ver **CUSTOMIZE.md** para instrucciones detalladas en lenguaje no técnico.

Resumen rápido:
1. Textos → `src/data/content.js`
2. Colores → `src/styles/theme.js`
3. Logo → reemplazar `<PlaceholderLogo>` en `Navbar.jsx`
4. Imágenes → cambiar URLs en `content.js → gallery.images`

---

## 📄 Páginas incluidas

| Ruta | Página | Descripción |
|---|---|---|
| `/` | Home | Hero + Servicios + Galería + Precios + Testimonios + CTA |
| `/servicios` | Servicios | Lista completa de 6 servicios con precios |
| `/galeria` | Galería | Grid masonry de 8 imágenes |
| `/reservar` | Reservar | Instrucciones de reserva + datos de contacto |

---

## 🎨 Paleta de colores

| Variable | Color | Uso |
|---|---|---|
| `primary` | `#c9a84c` | Dorado — acentos, botones, precios |
| `bg` | `#0d0d0d` | Negro carbón — fondo base |
| `text` | `#f5f0e8` | Crema — texto principal |
| `accent` | `#8b1a1a` | Borgoña — detalle secundario |

---

## 📞 Soporte

**AlphaDev Studios**
🌐 [alphadevstudios.com](https://alphadevstudios.com)

---

*Template generado por AlphaDev Studios — Sistema de templates por nicho v1.0*
