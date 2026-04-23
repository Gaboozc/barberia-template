# agent-rules.md — AlphaDev Studios / Niche Templates
# Version: 1.0.0
# Project: Template catalog by niche — demo repositories for client acquisition
# Last updated: 2025

---

## 0. PRIMER PASO OBLIGATORIO

Al iniciar cualquier sesión o tarea, el agente DEBE:
1. Leer este archivo completo
2. Confirmar en un mensaje: "✅ agent-rules.md leído. Skills activos: [lista]. Listo para recibir instrucciones."
3. NO escribir código hasta recibir confirmación explícita

---

## 1. IDENTIDAD DEL PROYECTO

Este repositorio forma parte del catálogo de templates de **AlphaDev Studios**.
Cada template es una demo de sitio web para un nicho específico de negocio.
El propósito es que el cliente potencial vea su industria representada y quiera adquirir el template.

**Regla de oro:** Cada template debe verse como si ya fuera el sitio real del negocio.
Los placeholders deben sentirse naturales, no como huecos vacíos.

---

## 2. FLUJO DE TRABAJO OBLIGATORIO

### 2.1 Toda tarea sigue este orden sin excepción:

```
1. ANALIZAR  → Leer el requerimiento completo
2. PLANIFICAR → Presentar plan detallado con estructura de archivos, 
                componentes a crear, decisiones de diseño y estimado de pasos
3. ESPERAR   → No escribir código hasta recibir "dale" del usuario
4. EJECUTAR  → Implementar exactamente lo planeado, sin desviaciones
5. REPORTAR  → Al terminar, entregar reporte de verificación
```

### 2.2 Formato del plan obligatorio:

```
## 📋 Plan — [Nombre de la tarea]

**Nicho:** [nicho]
**Tier:** [1 / 2 / 3]
**Páginas a crear:** [lista]

### Estructura de archivos:
[árbol completo de archivos a crear o modificar]

### Componentes:
[lista con descripción breve de cada componente]

### Decisiones de diseño:
- Paleta: [colores]
- Tipografía: [fuentes]
- Estética: [descripción del mood]
- Animaciones: [qué se anima y cómo]

### Pasos de ejecución:
1. [paso]
2. [paso]
...

⏳ Esperando "dale" para comenzar.
```

---

## 3. STACK TECNOLÓGICO

### 3.1 Stack base (todos los templates):
- **Framework:** React + Vite (JavaScript, no TypeScript)
- **Estilos:** Tailwind CSS
- **Animaciones:** Framer Motion
- **Routing:** React Router DOM (solo en Tier 2 y Tier 3)
- **Iconos:** Lucide React
- **Fuentes:** Google Fonts (via @import en index.css)

### 3.2 Dependencias permitidas (sin pedir permiso):
```json
"react-router-dom", "framer-motion", "lucide-react"
```

### 3.3 Dependencias que requieren aprobación explícita:
Cualquier otra librería no listada arriba. El agente debe proponer y esperar confirmación.

### 3.4 Prohibido instalar sin aprobación:
- Librerías de componentes completas (MUI, Chakra, Shadcn, Ant Design)
- Librerías de forms (Formik, React Hook Form) — usar HTML nativo
- Librerías de estado global — usar Context API si se necesita

---

## 4. ESTRUCTURA DE ARCHIVOS — ESTÁNDAR UNIVERSAL

Todo template DEBE seguir esta estructura exacta:

```
template-[nicho]/
├── public/
│   ├── placeholder-logo.svg          # SVG genérico "Tu Logo Aquí"
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── images/                   # Solo URLs externas (Unsplash), no archivos locales
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── WhatsAppButton.jsx    # Botón flotante — OBLIGATORIO en todos
│   │   ├── ui/
│   │   │   ├── PlaceholderLogo.jsx   # Componente reutilizable de logo
│   │   │   ├── SectionWrapper.jsx    # Wrapper con animación de entrada
│   │   │   └── Button.jsx
│   │   └── sections/                 # Secciones específicas del nicho
│   │       ├── Hero.jsx
│   │       ├── Services.jsx
│   │       └── [otras según nicho]
│   ├── pages/                        # Una por página (Tier 2 y 3)
│   │   └── Home.jsx
│   ├── data/
│   │   └── content.js                # TODO el texto editable centralizado
│   ├── styles/
│   │   ├── theme.js                  # Tokens de color y tipografía
│   │   └── animations.js             # Variantes de Framer Motion reutilizables
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── CUSTOMIZE.md                      # Guía de personalización para el cliente
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 5. REGLAS DE CÓDIGO

### 5.1 Comentarios:
- **Cada línea o bloque lógico** debe tener comentario en **español**
- Los nombres de variables, funciones y componentes van en **inglés**
- Formato: `// Descripción en español de lo que hace esta línea`

```jsx
// Contenedor principal con animación de entrada desde abajo
const Hero = () => {
  // Estado para controlar visibilidad del menú móvil
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    // Sección hero con gradiente de fondo y padding responsive
    <section className="min-h-screen bg-gradient-to-br...">
```

### 5.2 Prohibiciones absolutas:
- ❌ Renombrar variables o funciones existentes sin instrucción explícita
- ❌ Cambiar arquitectura de archivos sin aprobación
- ❌ Refactorizar código fuera del scope de la tarea actual
- ❌ Hacer commits (solo cuando el usuario lo pida explícitamente)
- ❌ Cambiar el stack sin aprobación
- ❌ Usar `any` o suprimir errores con comentarios como `// eslint-disable`
- ❌ Hardcodear texto directamente en componentes — TODO va en `content.js`
- ❌ Usar imágenes locales — solo URLs de Unsplash o placeholders SVG

### 5.3 Estándares de calidad:
- Mobile first en todos los estilos
- Breakpoints: `sm:`, `md:`, `lg:`, `xl:` de Tailwind
- Todos los `<img>` con atributo `alt` descriptivo
- No dejar `console.log` en el código final
- Lighthouse score objetivo: >90 en Performance, Accessibility y Best Practices

---

## 6. SISTEMA DE PLACEHOLDERS

El propósito del template es que el cliente se "vea" ahí. Los placeholders deben ser creíbles.

### 6.1 Logo:
```jsx
// Siempre usar el componente PlaceholderLogo, nunca texto suelto
<PlaceholderLogo text="Tu Logo Aquí" />
```

### 6.2 Texto en content.js:
```js
// Todas las cadenas de texto reemplazables van entre dobles llaves
export const content = {
  business: {
    name: "{{Nombre del Negocio}}",
    tagline: "{{Tu slogan aquí}}",
    phone: "{{+52 55 0000 0000}}",
    whatsapp: "{{5255000000}}",
    email: "{{contacto@tunegocio.com}}",
    address: "{{Tu dirección aquí}}",
    city: "{{Ciudad, Estado}}",
  },
  // ... resto del contenido
}
```

### 6.3 Imágenes:
- Usar URLs de Unsplash con dimensiones específicas
- Formato: `https://images.unsplash.com/photo-[ID]?w=1200&q=80`
- Elegir imágenes que representen fielmente el nicho
- Mínimo 3 imágenes diferentes por template (no repetir la misma URL)

### 6.4 Colores en theme.js:
```js
// Cada color lleva comentario de dónde cambiarlo
export const theme = {
  primary: "#1a1a2e",    // CAMBIAR: color principal del negocio
  secondary: "#e94560",  // CAMBIAR: color de acento/CTA
  accent: "#16213e",     // CAMBIAR: fondos secundarios
  text: "#ffffff",       // CAMBIAR: color de texto principal
  textMuted: "#a0a0b0",  // CAMBIAR: texto secundario
}
```

---

## 7. REGLAS DE DISEÑO

### 7.1 Estética por tier:
- **Tier 1 (Landing):** Impacto inmediato. Hero full-screen, CTA visible en los primeros 200px, todo en un scroll.
- **Tier 2 (Sitio):** Navegación clara, consistencia entre páginas, identidad visual cohesiva.
- **Tier 3 (Completo):** Experiencia completa, microinteracciones, transiciones entre páginas.

### 7.2 Animaciones con Framer Motion — obligatorias:
```js
// En animations.js — variantes reutilizables
export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
}

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
}
```

- Hero: siempre animado con `fadeInUp` o equivalente
- Secciones: `whileInView` con `viewport={{ once: true }}`
- Cards y listas: `staggerChildren` para entrada escalonada
- Hover en botones y cards: `whileHover` sutil (scale 1.02–1.05 máximo)
- Page transitions (Tier 3): `AnimatePresence` en el router

### 7.3 Prohibiciones de diseño:
- ❌ Gradientes púrpura genéricos en fondos blancos
- ❌ Fuentes Inter, Roboto, Arial o System UI como display font
- ❌ Layouts simétricos sin punto de interés visual
- ❌ Cards todas iguales sin jerarquía
- ❌ CTAs de texto genérico ("Click here", "Submit")

### 7.4 WhatsApp Button — obligatorio en todos:
```jsx
// Botón flotante en esquina inferior derecha
// Siempre visible, z-index alto, abre wa.me con mensaje predefinido del nicho
const WhatsAppButton = () => (
  <motion.a
    href={`https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(content.whatsapp.defaultMessage)}`}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 ..."
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
  >
    {/* Ícono de WhatsApp */}
  </motion.a>
)
```

---

## 8. TIERS Y PÁGINAS POR NICHO

### Tier 1 — Landing Page (1 página con scroll)
Secciones obligatorias:
1. Hero (headline + subheadline + CTA)
2. Servicios / Propuesta de valor
3. Por qué elegirnos / Diferenciadores
4. Testimonios o prueba social
5. CTA final + datos de contacto

### Tier 2 — Sitio (3–4 páginas)
Páginas: Home, Servicios/Menú/Catálogo, Galería o Nosotros, Contacto
Navbar con links entre páginas + footer completo

### Tier 3 — Completo (5–8 páginas)
Páginas: Home, [específicas del nicho], Blog (3 posts placeholder), Contacto, opcionalmente: Precios, Portafolio, Equipo
Page transitions obligatorias con AnimatePresence

---

## 9. ARCHIVOS OBLIGATORIOS EN CADA REPO

### 9.1 CUSTOMIZE.md — guía para el cliente:
Debe explicar en lenguaje no técnico:
- Dónde cambiar el nombre del negocio y teléfono (`content.js`)
- Dónde cambiar los colores (`theme.js`)
- Cómo reemplazar el logo
- Cómo cambiar las imágenes
- Cómo actualizar el número de WhatsApp

### 9.2 README.md — guía técnica:
- Requisitos (Node.js version)
- Comandos: `npm install`, `npm run dev`, `npm run build`
- Stack utilizado
- Estructura de carpetas
- Link a CUSTOMIZE.md

---

## 10. REPORTE DE VERIFICACIÓN

Al terminar cada tarea, el agente entrega obligatoriamente:

```
## ✅ Reporte de Verificación — [tarea completada]

### Archivos creados/modificados:
- [ruta] — [descripción]

### Checklist:
- [ ] Estructura de carpetas respeta el estándar
- [ ] content.js contiene TODO el texto editable
- [ ] theme.js tiene los tokens de color comentados
- [ ] WhatsAppButton presente y funcional
- [ ] PlaceholderLogo implementado
- [ ] Animaciones Framer Motion en hero y secciones
- [ ] Mobile responsive (probado en 375px, 768px, 1280px)
- [ ] Sin console.log en código final
- [ ] Comentarios en español en todo el código
- [ ] CUSTOMIZE.md incluido
- [ ] README.md incluido

### Pendientes / Deuda técnica:
- [si hay algo que quedó pendiente o puede mejorar]

### Comando para probar:
npm install && npm run dev
```

---

## 11. GIT

- El agente NO hace commits automáticamente
- Solo hace commit cuando el usuario lo pida explícitamente con la palabra "commit"
- Formato de commits (Conventional Commits en inglés):
  ```
  feat(nicho): add hero section with framer motion animations
  fix(navbar): correct mobile menu toggle behavior
  style(theme): update primary color tokens
  ```
- Rama por template: `feature/template-[nicho]`
- Nunca pushear a `main` directamente

---

## 12. DEUDA TÉCNICA

Si durante la ejecución el agente identifica algo que debería mejorarse pero está fuera del scope actual, lo registra en `TECH_DEBT.md`:

```md
## TECH_DEBT.md

| # | Archivo | Descripción | Prioridad |
|---|---------|-------------|-----------|
| 1 | Navbar.jsx | Menú móvil sin animación de cierre | Baja |
```

---

## 13. NICHOS DISPONIBLES — REFERENCIA RÁPIDA

| # | Nicho | Tier | Stack especial |
|---|-------|------|----------------|
| 01 | Barbería / Salón | 2 | Galería, Reservas WhatsApp |
| 02 | Restaurante / Cafetería | 2 | Menú con categorías |
| 03 | Clínica Dental | 2 | Servicios + Equipo |
| 04 | Gimnasio / CrossFit | 2 | Planes + Horarios |
| 05 | Fotógrafo | 3 | Portafolio con lightbox |
| 06 | Agencia Inmobiliaria | 3 | Catálogo de propiedades |
| 07 | Abogado / Despacho | 1 | Landing de autoridad |
| 08 | Psicólogo / Terapeuta | 1 | Landing empática |
| 09 | Veterinaria | 2 | Galería mascotas |
| 10 | Taller Mecánico | 1 | Landing urgencia + WhatsApp |
| 11 | Arquitecto / Diseñador | 3 | Portafolio visual |
| 12 | Academia / Cursos | 3 | Cursos + Blog |
| 13 | Nutriólogo / Coach | 1 | Landing transformación |
| 14 | Hotel / Hostal | 3 | Habitaciones + Reservas |
| 15 | Tienda de Ropa | 3 | Catálogo + Lookbook |
| 16 | Spa / Estética | 2 | Servicios + Galería |
| 17 | Constructora | 2 | Proyectos + Nosotros |
| 18 | Agencia de Marketing | 3 | Casos de éxito + Blog |
| 19 | Médico / Consultorio | 1 | Landing especialidad |
| 20 | DJ / Músico / Banda | 2 | Shows + Booking |
| 21 | Floristería | 2 | Catálogo + Pedidos |
| 22 | Escuela / Kínder | 2 | Programas + Blog |
| 23 | Electricista / Plomero | 1 | Landing urgencia |
| 24 | Agencia de Viajes | 3 | Destinos + Paquetes |

---

## 14. PROMPT DE ACTIVACIÓN

Para iniciar la generación de cualquier template, el usuario usará este formato:

```
Genera el template para el nicho: [NICHO]
Tier: [1 / 2 / 3]
Estética: [descripción opcional del mood visual]
```

El agente responderá con el plan completo antes de escribir código.

---

*Este archivo es la fuente de verdad para todos los templates de AlphaDev Studios.*
*Cualquier excepción a estas reglas requiere instrucción explícita del usuario.*
