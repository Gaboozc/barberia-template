# 🎨 Guía de Personalización — {{Nombre del Negocio}}

Bienvenido a tu nuevo sitio web. Esta guía está escrita para que puedas
personalizar el template sin necesidad de ser programador.

---

## ✅ Antes de empezar

Necesitas tener instalado:
- [Node.js](https://nodejs.org) versión 18 o superior
- Un editor de texto (recomendamos [VS Code](https://code.visualstudio.com) — es gratuito)

Para iniciar el sitio en tu computadora:
```bash
npm install
npm run dev
```
Luego abre tu navegador en `http://localhost:5173`

---

## 📝 Paso 1 — Cambia los textos del sitio

Abre el archivo:
```
src/data/content.js
```

Este archivo contiene **todo el texto del sitio**. Busca los campos que dicen
`{{...}}` y reemplázalos con la información real de tu negocio.

### Lo más importante que debes cambiar:

| Campo | Dónde está | Qué poner |
|-------|-----------|-----------|
| Nombre del negocio | `business.name` | El nombre oficial de tu negocio |
| Teléfono | `business.phone` | Tu número con código de área |
| WhatsApp | `business.whatsapp` | Número sin espacios ni símbolos (ej: `5215512345678`) |
| Correo | `business.email` | Tu correo de contacto |
| Dirección | `business.address` | Tu dirección física |
| Redes sociales | `business.social` | URLs completas de tus redes |
| Slogan | `business.tagline` | Tu frase de valor |

---

## 🎨 Paso 2 — Cambia los colores

Abre el archivo:
```
src/styles/theme.js
```

Busca la sección `colors` y cambia los valores de color.

### Los colores más importantes:

| Variable | Qué controla |
|----------|-------------|
| `primary` | Color principal — botones, acentos, links |
| `secondary` | Color de fondo de secciones especiales |
| `bgBase` | Color de fondo principal del sitio |
| `textPrimary` | Color del texto principal |

Los colores van en formato hexadecimal. Puedes elegir tus colores en:
- [coolors.co](https://coolors.co) — generador de paletas
- [htmlcolorcodes.com](https://htmlcolorcodes.com) — selector de colores

---

## 🖼️ Paso 3 — Cambia el logo

1. Prepara tu logo en formato **SVG o PNG** (fondo transparente)
2. Nómbralo `logo.svg` o `logo.png`
3. Colócalo en la carpeta `public/`
4. En el archivo `src/components/layout/Navbar.jsx`, reemplaza el componente
   `<PlaceholderLogo>` por:
   ```jsx
   <img src="/logo.svg" alt="Logo de tu negocio" className="h-10 w-auto" />
   ```

---

## 📸 Paso 4 — Cambia las imágenes

Las imágenes están referenciadas en `src/data/content.js`.

Para cambiar una imagen:
1. Sube tu imagen a un servicio gratuito como [Cloudinary](https://cloudinary.com)
   o [ImgBB](https://imgbb.com)
2. Copia la URL de la imagen
3. En `content.js`, reemplaza la URL de Unsplash por la tuya

**Consejo:** Para que el sitio cargue rápido, usa imágenes de máximo 1MB.
Puedes comprimir tus imágenes en [squoosh.app](https://squoosh.app) (gratuito).

---

## 💬 Paso 5 — Configura WhatsApp

En `src/data/content.js`, busca la sección `contact.whatsapp`:

```js
whatsapp: {
  defaultMessage: "Hola, me interesa conocer más sobre sus servicios...",
  buttonText: "Escríbenos por WhatsApp",
},
```

Personaliza el mensaje que recibirás cuando alguien haga clic en el botón de WhatsApp.

---

## 🔤 Paso 6 — Cambia las fuentes (opcional)

Las fuentes se importan en `src/index.css`.

Puedes explorar fuentes en [Google Fonts](https://fonts.google.com) y
cambiarlas en `src/styles/theme.js` en la sección `fonts`.

---

## 🚀 Paso 7 — Publicar tu sitio

Para generar los archivos finales listos para publicar:
```bash
npm run build
```

Los archivos quedarán en la carpeta `dist/`. Puedes subir esa carpeta a:
- [Vercel](https://vercel.com) — recomendado, gratis
- [Netlify](https://netlify.com) — también gratis
- O tu servicio de hosting favorito

---

## 🆘 ¿Necesitas ayuda?

Si algo no queda como lo esperas o quieres personalización adicional,
contáctanos:

**AlphaDev Studios**
📧 contacto@alphadevstudios.com
💬 WhatsApp: [Escríbenos](https://wa.me/TUNUMERO)
🌐 [alphadevstudios.com](https://alphadevstudios.com)

---

*Esta guía asume que el template fue entregado por AlphaDev Studios.*
*Modificaciones fuera del alcance de esta guía pueden requerir desarrollo adicional.*
