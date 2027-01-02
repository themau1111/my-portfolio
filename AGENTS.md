# Portafolio de Mauricio Lozano

- Trabaja desde la raíz con npm y Node 20.19.0 (`.nvmrc`). Para una instalación limpia usa `npm ci`. Inicia desarrollo con `npm run dev`.
- Usa Next.js App Router, TypeScript estricto y Tailwind CSS 4. El alias `@/` apunta a `src/`. Sigue la separación actual entre la página de servidor en `src/app/page.tsx` y la composición interactiva en `src/app/components/Portfolio.tsx`.
- Para texto visible de las secciones usa `next-intl`. Mantén las mismas claves en `messages/es.json` y `messages/en.json`.
- Antes de modificar idiomas, tarjetas, animaciones o contenido embebido, consulta la [guía técnica](docs/guia-tecnica.md). Cada proyecto tiene un identificador para su constelación y capturas locales.
- Tras cambiar código ejecuta `npm run lint` y `npm run typecheck`. Para cambios de producción comprueba también `npm run build`. No hay script de pruebas automatizadas.
- Consulta los [pendientes de proyectos](docs/pendientes.md) cuando trabajes en Laser Studio o las invitaciones.
