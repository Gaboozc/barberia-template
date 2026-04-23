# 🎨 Guía de Personalización — Template Barbería

Esta guía te explica cómo convertir este template en el sitio real de tu barbería.
No necesitas saber programar para los cambios más importantes.

---

## ✅ Requisitos previos

- [Node.js 18+](https://nodejs.org)
- [VS Code](https://code.visualstudio.com) (recomendado)

```bash
npm install
npm run dev
# Abre http://localhost:5173
```

---

## 📝 Paso 1 — Datos del negocio

Abre: `src/data/content.js`

Reemplaza estos campos en la sección `business`:

```js
name: "El Barbero de Sevilla",           // ← Nombre de tu barbería
tagline: "Cortes que definen caracteres", // ← Tu slogan
phone: "+52 55 1234 5678",
whatsapp: "5215512345678",               // ← Sin espacios ni símbolos
email: "hola@tubarberia.com",
address: "Av. Insurgentes 123, Roma Norte",
city: "Ciudad de México, CDMX",
```

---

## 💬 Paso 2 — Mensaje de WhatsApp

En `content.js`, busca `booking.whatsappMessage` y personaliza el mensaje:

```js
whatsappMessage: "Hola, me gustaría reservar un corte. ¿Tienen disponibilidad esta semana?"
```

Este es el texto que recibirás cada vez que alguien haga clic en el botón de WhatsApp.

---

## ✂️ Paso 3 — Servicios y precios

En `content.js`, sección `services.items`, edita cada servicio:

```js
{
  title: "Corte Clásico",              // ← Nombre de tu servicio
  description: "Tu descripción...",    // ← Describe el servicio
  duration: "45 min",                  // ← Tiempo estimado
  price: "$180",                       // ← Tu precio real
}
```

Puedes agregar o quitar servicios duplicando o eliminando bloques `{ }`.

---

## 💳 Paso 4 — Planes de membresía

En `content.js`, sección `pricing.plans`. Si no manejas membresías,
puedes ocultar esta sección comentando `<Pricing />` en `src/pages/Home.jsx`.

---

## 🖼️ Paso 5 — Logo

En `src/components/layout/Navbar.jsx`, reemplaza:
```jsx
<PlaceholderLogo size="sm" />
```
Por:
```jsx
<img src="/logo.svg" alt="Logo de tu barbería" className="h-8 w-auto" />
```

Coloca tu logo en `public/logo.svg` (o `.png`).

---

## 📸 Paso 6 — Imágenes de galería

En `content.js`, sección `gallery.images`, cambia las URLs de Unsplash
por fotos reales de tu barbería. Sube tus fotos a [Cloudinary](https://cloudinary.com)
y pega las URLs aquí.

También cambia la imagen del Hero en `hero.backgroundImage`.

---

## 🎨 Paso 7 — Colores de tu marca

Abre `src/styles/theme.js` y cambia:

```js
primary: "#c9a84c",   // Tu color principal (ej: azul marino "#1e3a5f")
accent: "#8b1a1a",    // Tu color de acento
bg: "#0d0d0d",        // Fondo — puedes aclarar si prefieres (ej: "#0a0f1e")
```

También actualiza las variables en `src/index.css` sección `:root`.

---

## 🗓️ Paso 8 — Horarios

En `content.js`, sección `business.hours`:
```js
weekdays: "Lunes a Viernes: 10:00 – 20:00",
saturday: "Sábado: 9:00 – 18:00",
sunday:   "Domingo: Cerrado",
```

---

## 🚀 Paso 9 — Publicar en Vercel (gratis)

1. Sube el proyecto a GitHub
2. Ve a [vercel.com](https://vercel.com) → "New Project"
3. Conecta tu repositorio
4. Vercel detecta Vite automáticamente → Deploy

Tu sitio estará en línea en menos de 2 minutos.

---

## 🆘 ¿Necesitas ayuda?

**AlphaDev Studios**
🌐 [alphadevstudios.com](https://alphadevstudios.com)
