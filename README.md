# Yahir Rivero — Portafolio & Full-Stack

Portafolio profesional interactivo construido con arquitectura modular orientada al rendimiento, escena 3D en tiempo real con **Three.js**, animaciones aceleradas por GPU con **GSAP** y soporte bilingüe (**Español / Inglés**).

---

## Stack Tecnológico

- **Framework & UI:** Astro, React, TypeScript, Tailwind CSS
- **Gráficos 3D & Animación:** Three.js (WebGL), GSAP + ScrollTrigger
- **Iconografía & Activos:** Lucide React, imágenes optimizadas en formato `.webp`
- **Despliegue:** Vercel (Static Site Generation)

---

## Proyectos Destacados

1. **Sistema de Gestión Veterinaria (`Clínica Veterinaria Dra. Ana María Camacaro M.V.`)**
   - Plataforma integral full-stack desarrollada con Python, FastAPI, Bootstrap 5 y MySQL/MariaDB, con control de acceso por roles, reportes PDF/Excel, soporte multi-idioma y triaje asistido.
2. **Aprende Testing (`Plataforma Interactiva de QA`)**
   - Entorno educativo interactivo enfocado en calidad de software, pruebas unitarias con Pytest, análisis estático y buenas prácticas de testing.
3. **Sistema de Gestión Psicológica (`Sala de Armas Jacinto Lara`)**
   - Sistema integral para la administración de historias, seguimiento y gestión operativa del departamento psicológico.
4. **Aplicación Móvil (`React Native`)**
   - Prototipo móvil multiplataforma enfocado en experiencia de usuario fluida y consumo eficiente de APIs.

---

## Arquitectura y Optimizaciones de Rendimiento

- **Control del Ciclo WebGL (`IntersectionObserver`):** El motor 3D de Three.js pausa automáticamente su bucle `requestAnimationFrame` cuando el usuario hace scroll fuera del Hero o cambia de pestaña, liberando la GPU para el resto de la navegación.
- **Pre-decodificación de Imágenes:** Uso de `requestIdleCallback` e `HTMLImageElement.decode()` en segundo plano para evitar bloqueos del hilo principal al entrar en la galería de proyectos.
- **Animaciones por GPU:** Transiciones de entrada gestionadas con `force3D: true` y eventos `pointermove` limitados por fotograma (`requestAnimationFrame`).

---

## Instalación y Ejecución Local

```bash
# Clonar el repositorio
git clone https://github.com/WIZZARD666/yahir-rivero-portfolio.git

# Entrar al directorio e instalar dependencias
cd yahir-rivero-portfolio
npm install

# Iniciar servidor de desarrollo
npm run dev

# Generar compilación de producción
npm run build
```

---

## Contacto

- **Autor:** Yahir Rivero — TSU en Informática | Estudiante de Ingeniería en Informática
- **GitHub:** [@WIZZARD666](https://github.com/WIZZARD666)
