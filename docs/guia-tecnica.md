# Guía técnica

Todas las rutas de archivos parten de la raíz del portafolio.

## Idiomas

`proxy.ts` configura la detección de idioma de next-intl. Para cargar mensajes, `src/i18n/request.ts` lee la cookie `NEXT_LOCALE` y pasa su valor por `getSafeLocale` de `src/i18n/locales.ts`. Acepta `es` y `en`. Si falta el valor o es inválido, devuelve `en`.

`src/app/layout.tsx` establece el idioma del HTML y monta `NextIntlClientProvider`. En `src/app/components/Portfolio.tsx`, el selector llama a la acción de servidor `setUserLocale` de `src/services/locale.ts` y después a `router.refresh()`. Conserva la validación y la cookie HttpOnly. Prueba el cambio en ambos sentidos y recarga para verificar persistencia, textos y atributo `lang`.

## Tarjetas y fondo 3D

En `src/app/components/ProjectsSection.tsx`, cada proyecto tiene un identificador estable y una o más demos. Usa el mismo identificador en `projects.items` de ambos idiomas y en el registro de constelaciones de `src/app/components/ScrollStars.tsx`. El tipo `ProjectId` deriva de la lista de proyectos.

El foco y la tarjeta que cruza el centro de la pantalla al desplazarse activan la constelación a través de `Portfolio.tsx` y `ClientCanvas.tsx` en `src/app/components/`. Con movimiento reducido se omite el fondo 3D.

## Vistas previas y CSP

Las capturas WebP de `public/` enlazan a producción. Usa solo portadas públicas sin datos de invitados. Para repositorios privados asigna `repo: null`. Los enlaces externos usan `rel="noopener noreferrer"` y no necesitan permisos de `frame-src` en `next.config.ts`.

## Verificación local

Después de compilar, usa `npm run start` para revisar producción. La compilación puede necesitar acceso a Google Fonts para Geist y Geist Mono. En móvil y escritorio, desplázate a proyectos, revisa consola y cabeceras de red, recorre los enlaces con Tab y prueba el puntero. Repite con movimiento reducido. Para auditar dependencias de producción usa `npm run audit:prod` con acceso al registro de npm.
