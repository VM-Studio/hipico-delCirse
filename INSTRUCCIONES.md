# 🐴 Hípico Del Cirsee - Website

Sitio web elegante y moderno para el centro ecuestre **Hípico Del Cirsee**. Diseñado con una estética inspirada en Polo Ralph Lauren, combinando elegancia, tradición y modernidad.

## 🎨 Sistema de Diseño

### Paleta de Colores

- **Azul Oscuro** (`#002147`): Color protagonista para navbar, títulos importantes y botones principales
- **Crema** (`#F5F1E8`): Base cálida para fondos y bloques de texto
- **Plateado** (`#C0C0C0`): Detalles finos, bordes, íconos y líneas divisorias
- **Blanco** (`#FFFFFF`): Fondos de secciones alternadas
- **Dorado** (opcional - `#D4AF37`): Detalles sutiles si se desea

### Tipografías

- **Serif** (Playfair Display): Para títulos (H1, H2, H3) - Estilo editorial elegante
- **Sans Serif** (Inter): Para textos de párrafo - Moderna, fina y legible
- **Tracking espaciado**: En botones y menú para efecto premium

### Componentes

El sitio utiliza componentes reutilizables con efecto hover y transiciones suaves:

- **Navbar**: Fijo en la parte superior con scroll effect
- **Footer**: Tres columnas (Contacto, Identidad, Links)
- **Button**: Tres variantes (primary, secondary, outline)
- **Card**: Tarjetas modernas con bordes plateados y sombras sutiles
- **IconCard**: Tarjetas con íconos para características destacadas

## 📂 Estructura del Proyecto

```
src/
├── app/
│   ├── page.tsx                 # Página de Inicio (Home)
│   ├── concursos/page.tsx       # Página de Concursos
│   ├── clases/page.tsx          # Página de Clases
│   ├── instalaciones/page.tsx   # Página de Instalaciones
│   ├── contacto/page.tsx        # Página de Contacto
│   ├── layout.tsx               # Layout principal con Navbar y Footer
│   └── globals.css              # Estilos globales y variables CSS
├── components/
│   ├── Navbar.tsx               # Barra de navegación
│   ├── Footer.tsx               # Pie de página
│   ├── Button.tsx               # Componente de botón
│   └── Card.tsx                 # Componentes de tarjetas
└── public/                      # Carpeta para imágenes (agregar aquí)
```

## 🖼️ Imágenes a Agregar

Todas las imágenes deben cargarse en la carpeta `/public`. A continuación, los espacios donde se necesitan fotos:

### Página de Inicio (Home)
1. **Hero Principal**: Foto vertical de jinete/amazona con caballo (outfit tipo polo/equitación)
2. **Sección "Sobre el hípico"**: Foto de instalaciones o pista
3. **Galería de momentos**: 3 fotos de actividades del hípico

### Página de Concursos
1. **Hero**: Foto de pista de salto o entrega de premios
2. **Galería**: 8 fotos de concursos pasados y momentos destacados

### Página de Clases
1. **Hero**: Foto de clase en curso (niños/jóvenes montando con casco)
2. **Metodología**: Foto de profesor ajustando equipo a alumno

### Página de Instalaciones
1. **Hero**: Vista panorámica del hípico (amplia)
2. **Pistas**: Foto de pista de arena o salto
3. **Boxes**: Foto de establos/boxes
4. **Club House**: Foto del área social
5. **Servicios**: Foto de veterinaria/herrería
6. **Galería de detalles**: 6 fotos de:
   - Establos ordenados
   - Detalles de monturas
   - Trofeos y premios
   - Banderines
   - Detalles de cuero/madera
   - Detalles de metal

### Página de Contacto
1. **Foto circular en Footer**: Logo del hípico o foto representativa
2. **Mapa**: Integrar Google Maps embed (opcional)

## 🚀 Cómo Ejecutar el Proyecto

### Requisitos Previos
- Node.js 18+ instalado
- npm o yarn

### Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar el servidor de desarrollo:
```bash
npm run dev
```

3. Abrir en el navegador:
```
http://localhost:3000
```

### Comandos Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Compila el proyecto para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## 📝 Personalización

### Cambiar Colores

Editar las variables CSS en `src/app/globals.css`:

```css
:root {
  --color-navy: #002147;      /* Azul oscuro */
  --color-cream: #F5F1E8;     /* Crema */
  --color-silver: #C0C0C0;    /* Plateado */
  /* ... */
}
```

### Cambiar Contenido

Cada página tiene su contenido hardcodeado. Para editarlo:

1. Ir al archivo correspondiente en `src/app/[pagina]/page.tsx`
2. Modificar textos, títulos y descripciones directamente
3. Los cambios se reflejarán automáticamente en desarrollo

### Añadir Imágenes

1. Agregar las imágenes a `/public/images/`
2. Reemplazar los placeholders en los componentes:

```tsx
// Antes (placeholder):
<div className="text-8xl mb-4">🐴</div>

// Después (con imagen real):
<Image 
  src="/images/hero-jinete.jpg" 
  alt="Jinete con caballo"
  fill
  className="object-cover"
/>
```

### Conectar Formulario de Contacto

El formulario en `/contacto` tiene un handler básico. Para conectarlo:

1. Integrar con un servicio de email (SendGrid, Resend, etc.)
2. O conectar con un backend propio
3. Editar la función `handleSubmit` en `src/app/contacto/page.tsx`

## 🎯 Características Principales

✅ **Diseño Responsivo**: Funciona perfectamente en móvil, tablet y desktop
✅ **Navegación Fija**: Navbar que permanece visible al hacer scroll
✅ **Animaciones Suaves**: Transiciones elegantes en hover y scroll
✅ **Componentes Reutilizables**: Arquitectura modular y mantenible
✅ **SEO Optimizado**: Metadata configurada en cada página
✅ **Accesibilidad**: Labels y ARIA attributes implementados
✅ **Performance**: Optimizado con Next.js 15 y App Router

## 📱 Páginas Implementadas

1. **Inicio (/)**: Hero dividido, sobre el hípico, pilares, links a concursos/clases
2. **Concursos (/concursos)**: Listado con filtros, tarjetas de eventos, galería
3. **Clases (/clases)**: Tipos de clases, metodología, seguridad
4. **Instalaciones (/instalaciones)**: Pistas, boxes, club house, servicios, galería
5. **Contacto (/contacto)**: Formulario, datos directos, horarios, mapa

## 🔧 Tecnologías Utilizadas

- **Next.js 15** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **React** - Librería UI
- **Google Fonts** - Playfair Display + Inter

## 📞 Información de Contacto (Placeholder)

Actualizar en todos los archivos donde aparezca:

- **Teléfono**: +54 9 11 1234-5678
- **Email**: info@hipicodelcirsee.com
- **Dirección**: Ruta Provincial 23, Km 15, Pilar, Buenos Aires

## 💡 Próximos Pasos Sugeridos

1. ✅ Cargar todas las imágenes en `/public`
2. ✅ Actualizar datos de contacto reales
3. ✅ Integrar Google Maps en la página de contacto
4. ✅ Conectar el formulario con un servicio de email
5. ✅ Añadir enlaces reales a redes sociales
6. ✅ Configurar dominio y hosting
7. ✅ Implementar analytics (Google Analytics, etc.)
8. ✅ Añadir más fotos a las galerías
9. ✅ Crear un CMS si se desea contenido dinámico

## 📄 Licencia

Proyecto creado para Hípico Del Cirsee.

---

**Desarrollado con 🐴 y ❤️ para el mundo ecuestre**
