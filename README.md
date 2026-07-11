# 🍭 Dolce Candy Boutique

Sitio web oficial de **Dolce Candy Boutique**, el primer Coffee Candy Bar de Venezuela. Ubicado en Caracas con dos sedes: Campo Claro y El Bosque.

La combinación perfecta entre el mejor café y las golosinas más exclusivas del mundo. Como un niño en una dulcería.

---

## 🚀 Despliegue en Vercel

Tienes dos opciones para desplegar este proyecto en Vercel:

### Opción A: Vercel CLI (recomendada y más rápida)

1. **Instala la Vercel CLI** (solo la primera vez):
   ```bash
   npm install -g vercel
   ```

2. **Inicia sesión** en Vercel:
   ```bash
   vercel login
   ```

3. **Desde la carpeta del proyecto**, ejecuta:
   ```bash
   vercel
   ```
   Responde a las preguntas que aparecen (puedes dejar los valores por defecto presionando Enter).

4. **Despliegue de producción**:
   ```bash
   vercel --prod
   ```

¡Listo! Vercel te dará una URL pública donde tu sitio estará disponible.

---

### Opción B: Vía GitHub + Dashboard de Vercel

1. **Crea un repositorio en GitHub** y sube el contenido de esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Inicial: Dolce Candy Boutique"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/dolce-candy-boutique.git
   git push -u origin main
   ```

2. **Entra a [vercel.com](https://vercel.com)** e inicia sesión con tu cuenta de GitHub.

3. Click en **"Add New..." → "Project"**.

4. Importa el repositorio `dolce-candy-boutique` de tu cuenta de GitHub.

5. Vercel detectará automáticamente que es un proyecto Next.js. La configuración por defecto funciona sin cambios:
   - **Framework Preset**: Next.js
   - **Build Command**: `next build` (auto-detectado)
   - **Output Directory**: `.next` (auto-detectado)
   - **Install Command**: `npm install` (auto-detectado)

6. Click en **"Deploy"** y espera ~2 minutos.

7. ¡Tu sitio estará disponible en una URL como `dolce-candy-boutique.vercel.app`!

---

## 🛠️ Desarrollo local

Si quieres modificar el sitio:

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir http://localhost:3000

# 4. Para build de producción
npm run build && npm start
```

**Requisitos**:
- Node.js 18.18+ (recomendado Node 20+)
- npm 9+ (o pnpm / yarn / bun)

---

## 📁 Estructura del proyecto

```
dolce-candy-boutique/
├── public/
│   └── dolce/              # Imágenes de marca, productos y sedes
├── src/
│   ├── app/
│   │   ├── globals.css     # Sistema de diseño + animaciones
│   │   ├── layout.tsx      # Metadata SEO + fuentes (Fredoka, Quicksand, Pacifico)
│   │   └── page.tsx        # Composición de la página principal
│   ├── components/
│   │   ├── dolce/          # Componentes de Dolce Candy
│   │   │   ├── navbar.tsx
│   │   │   ├── hero.tsx
│   │   │   ├── concept.tsx
│   │   │   ├── catalog.tsx
│   │   │   ├── categories.tsx
│   │   │   ├── reviews.tsx
│   │   │   ├── locations.tsx
│   │   │   ├── contact.tsx
│   │   │   └── floating-whatsapp.tsx
│   │   └── ui/             # Componentes shadcn/ui
│   ├── hooks/
│   └── lib/
│       └── utils.ts
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── components.json
└── eslint.config.mjs
```

---

## 🎨 Personalización

### Cambiar información de contacto

Edita los siguientes archivos:

- **WhatsApp / Teléfono**: buscá `+58 412 2861719` o `584122861719` en `src/components/dolce/` (aparece en navbar.tsx, hero.tsx, catalog.tsx, locations.tsx, contact.tsx, floating-whatsapp.tsx)
- **Email**: `dolcecandyboutique@gmail.com` en `src/components/dolce/contact.tsx`
- **Instagram**: `@dolce.candy.boutique` en `src/components/dolce/` (navbar.tsx, hero.tsx, reviews.tsx, contact.tsx)
- **Direcciones y horarios de las sedes**: array `LOCATIONS` en `src/components/dolce/locations.tsx`
- **Productos del catálogo**: array `PRODUCTS` en `src/components/dolce/catalog.tsx`
- **Categorías**: array `CATEGORIES` en `src/components/dolce/categories.tsx`
- **Reviews de Instagram**: array `REVIEWS` en `src/components/dolce/reviews.tsx`

### Cambiar colores de marca

Edita las variables CSS en `src/app/globals.css` (sección `:root`):

```css
--primary: #ec4899;        /* Rosa magenta principal */
--accent: #f59e0b;         /* Dorado/ámbar */
--background: #fff8f0;     /* Crema */
```

### Reemplazar imágenes

Las imágenes están en `public/dolce/`. Simplemente reemplaza los archivos manteniendo los mismos nombres, o cambia las rutas en los componentes.

---

## 📋 Secciones del sitio

1. **Navbar** — Navegación sticky con menú móvil
2. **Hero** — "Como un niño en una dulcería" + candies flotantes animados
3. **Concepto** — 3 pilares del Coffee Candy Bar
4. **Catálogo** — 6 productos destacados con badges y CTAs
5. **Categorías** — Grid de 6 categorías en sección oscura premium
6. **Reviews** — Cards estilo Instagram Reels + stats banner
7. **Sedes** — 2 tarjetas con fotos, direcciones, horarios y Google Maps
8. **Contacto** — WhatsApp, Instagram, Email + CTA gigante
9. **Footer** — Brand, navegación, sedes, redes
10. **Botón flotante** de WhatsApp siempre visible

---

## 📞 Información de contacto de Dolce Candy Boutique

- **WhatsApp**: +58 412 2861719
- **Instagram**: [@dolce.candy.boutique](https://www.instagram.com/dolce.candy.boutique)
- **Email**: dolcecandyboutique@gmail.com
- **Sedes**:
  - Campo Claro: Av. Principal de Campo Claro, Edif. San Antonio, Caracas
  - El Bosque: Av. Principal del Bosque, Edif. El Bosque, Caracas

---

## 🧰 Stack tecnológico

- **Framework**: [Next.js 16](https://nextjs.org) (App Router)
- **Lenguaje**: TypeScript 5
- **Estilos**: [Tailwind CSS 4](https://tailwindcss.com)
- **UI**: [shadcn/ui](https://ui.shadcn.com) + [Radix UI](https://www.radix-ui.com)
- **Iconos**: [lucide-react](https://lucide.dev)
- **Fuentes**: [Fredoka](https://fonts.google.com/specimen/Fredoka), [Quicksand](https://fonts.google.com/specimen/Quicksand), [Pacifico](https://fonts.google.com/specimen/Pacifico) (Google Fonts)

---

## 📝 Licencia

Este proyecto es propiedad de Dolce Candy Boutique. Todos los derechos reservados © 2026.
