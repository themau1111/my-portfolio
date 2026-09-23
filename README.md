# Mauricio Lozano — Portfolio

Portafolio personal bilingüe construido con Next.js. Presenta una selección de proyectos frontend, incluido MusicAula, mediante una experiencia espacial y accesible. La interfaz incluye navegación por secciones, señales visuales de proyectos, una explicación del proceso de trabajo y un cierre de contacto hacia GitHub.

## Stack

- Next.js, React y TypeScript
- Tailwind CSS y Framer Motion
- React Three Fiber / Three.js para el fondo animado
- `next-intl` para inglés y español

## Desarrollo

Se requiere Node.js 20.19 o posterior. Con `nvm`:

```bash
nvm use
npm ci
npm run dev
```

Scripts disponibles:

```bash
npm run lint
npm run typecheck
npm run build
npm run audit:prod
```

## Seguridad y accesibilidad

- La preferencia de idioma se valida contra `en` y `es`; la cookie es `HttpOnly`, `SameSite=Lax` y `Secure` en producción.
- La configuración de Next entrega CSP, protección contra iframes, `nosniff`, política de referrer y permisos mínimos del navegador.
- La animación de fondo se omite cuando el usuario prefiere movimiento reducido; los controles tienen foco visible y etiquetas accesibles.

## Despliegue

Construye con `npm run build` y sirve con `npm run start`. Antes de publicar, ejecuta las verificaciones anteriores y confirma las cabeceras HTTP en el entorno de producción.
