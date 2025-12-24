#  Tiffa - Sitio Web Moderno con Next.js

Sitio web profesional y moderno desarrollado con Next.js, TailwindCSS y Framer Motion. Una plataforma digital que combina diseño elegante con funcionalidad avanzada para ofrecer una experiencia de usuario excepcional.

##  Descripción del Proyecto

Este es un sitio web de última generación que utiliza las tecnologías más modernas para crear una presencia digital profesional y atractiva:

- **Diseño Responsive**: Adaptado perfectamente a todos los dispositivos
- **Animaciones Suaves**: Transiciones y efectos visuales profesionales con Framer Motion
- **Optimización SEO**: Configurado para máxima visibilidad en motores de búsqueda
- **Rendimiento Óptimo**: Carga rápida y experiencia fluida
- **TypeScript**: Código robusto y mantenible

##  Tecnologías

Este proyecto está construido con un stack moderno y profesional:

- **Next.js 14** - Framework React para producción
- **React 18** - Biblioteca UI con las últimas características
- **TailwindCSS 3** - Framework CSS utility-first
- **Framer Motion 12** - Biblioteca de animaciones profesionales
- **TypeScript 5** - Tipado estático para código robusto
- **Heroicons** - Iconos modernos y elegantes

##  Instalación y Desarrollo

### Requisitos Previos
- Node.js 18+
- npm o yarn

### Configuración Inicial

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   El sitio estará disponible en http://localhost:3000

3. **Construir para producción**:
   ```bash
   npm run build
   ```

4. **Iniciar servidor de producción**:
   ```bash
   npm start
   ```

##  Estructura del Proyecto

```
tiffa/
 src/
    app/              # App Router de Next.js
       layout.tsx    # Layout principal
       page.tsx      # Página de inicio
       globals.css   # Estilos globales
    components/       # Componentes reutilizables
 public/               # Archivos estáticos
 images/               # Imágenes del proyecto
 .firebase/            # Configuración Firebase
 out/                  # Build estático
 package.json          # Dependencias del proyecto
```

##  Características

- **Diseño Moderno**: Interfaz limpia y profesional
- **Optimizado para Móviles**: Experience fluida en todos los dispositivos
- **Animaciones Elegantes**: Transiciones suaves con Framer Motion
- **SEO Optimizado**: Meta tags y estructura optimizada para buscadores
- **Rendimiento**: Optimizado para Core Web Vitals
- **Firebase Ready**: Configurado para despliegue en Firebase Hosting

##  Despliegue

### Firebase Hosting

El proyecto está configurado para despliegue en Firebase:

```bash
npm run build
firebase deploy
```

### Otras Plataformas

Compatible con:
- Vercel
- Netlify
- AWS Amplify
- Cualquier hosting con soporte para Next.js

##  Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Construye para producción
- `npm start` - Inicia servidor de producción
- `npm run lint` - Ejecuta el linter

##  Configuración

### TailwindCSS

Configurado en `tailwind.config.js` con:
- Soporte para dark mode
- Colores personalizados
- Utilidades extendidas

### Next.js

Configurado en `next.config.js` con:
- Exportación estática
- Optimización de imágenes
- Output standalone

##  Licencia

ISC License

##  Desarrollo

Desarrollado con las mejores prácticas de desarrollo web moderno, siguiendo los estándares de la industria para garantizar código mantenible y escalable.

---

**Versión**: 1.0.0  
**Autor**: Desarrollo profesional con Next.js y React
