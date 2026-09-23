# Revisión de seguridad, estructura y diseño — 2026-09-22

## Resumen ejecutivo

El portafolio es una aplicación Next.js pequeña, sin rutas API, autenticación ni datos de usuario. La superficie de ataque propia es baja y no se encontraron sinks de XSS, secretos expuestos ni enlaces vulnerables a *tabnabbing*. Sin embargo, la dependencia bloqueada de Next.js (`15.3.1`) tiene vulnerabilidades críticas conocidas. También faltan cabeceras de seguridad declaradas en el repositorio y la selección de idioma confía en una cookie sin validarla antes de construir una importación dinámica.

Actualización 2026-09-22: se implementaron los controles de locale/cookies, cabeceras, accesibilidad y actualización de dependencias descritos en este informe. Debe mantenerse como verificación histórica; las comprobaciones actuales se ejecutan mediante los scripts documentados en el README.

## Estado de implementación — 2026-09-22

- **SEC-001 completado:** Next.js fue migrado a `16.3.6`, React/React DOM a `19.2.3`, `next-intl` se actualizó y `npm audit --omit=dev --audit-level=high` termina con **0 vulnerabilidades**. Se agregó `.nvmrc`, `engines` y scripts de lint, typecheck y auditoría.
- **SEC-002 completado:** `next.config.ts` entrega CSP, `nosniff`, protección contra iframes, Referrer-Policy y Permissions-Policy.
- **SEC-003 completado:** la cookie `NEXT_LOCALE` se restringe a `en`/`es`, se guarda como `HttpOnly`/`SameSite=Lax` y las traducciones se cargan mediante imports explícitos.
- **Arquitectura y experiencia completadas:** el middleware se migró a `proxy.ts` para Next 16; el home se dividió en composición y secciones; se retiró la tarjeta dummy; el Canvas se carga sólo en cliente, reduce su densidad y respeta `prefers-reduced-motion`.
- **Validado:** `npm run lint`, `npm run typecheck` y `npm run build` pasan con Node `20.19.5`.

## Hallazgos de seguridad

### SEC-001 — Actualizar Next.js y dependencias transitivas

- **Severidad:** Crítica
- **Ubicación:** `package.json:13`, `package-lock.json`
- **Evidencia:** La aplicación declara `"next": "15.3.1"`. `npm audit --omit=dev` identificó una vulnerabilidad crítica de Next.js, además de hallazgos altos en `nanoid`, `postcss` y `sharp`, y moderados en `next-intl` y `fflate`.
- **Impacto:** Aunque el portafolio no expone una API propia, usa App Router y sirve React Server Components; una versión sin parches deja el servidor expuesto a vulnerabilidades conocidas del framework y sus dependencias.
- **Corrección:** Actualizar como mínimo a la rama de mantenimiento parcheada de Next.js (actualmente `15.5.26`) y actualizar `next-intl` a una versión corregida. Ejecutar después `npm audit`, `npm run build` y una prueba de regresión visual. No ejecutar `npm audit fix --force` a ciegas, porque puede introducir cambios incompatibles.
- **Mitigación:** Activar Dependabot/Renovate y un job CI de `npm ci`, `npm audit --omit=dev`, lint y build.
- **Nota de certeza:** Confirmado localmente por `npm audit`; la versión de destino debe revalidarse justo antes de actualizar.

### SEC-002 — Añadir una línea base de cabeceras HTTP de seguridad

- **Severidad:** Media
- **Ubicación:** `next.config.ts:4`
- **Evidencia:** La configuración exporta un objeto vacío (`const nextConfig: NextConfig = {};`). No hay `vercel.json`, proxy ni configuración de CDN en el repositorio que defina CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` o protección contra *clickjacking*.
- **Impacto:** Si la infraestructura no las añade, el navegador no dispone de defensas de profundidad ante inyección, carga de tipos inesperados, fuga de referrer o embeber la página dentro de un iframe.
- **Corrección:** Definir cabeceras globales en `next.config.ts` o en el edge/CDN. Empezar CSP en modo Report-Only y permitir sólo los orígenes estrictamente necesarios para fuentes, WebGL y recursos propios; después aplicar una CSP exigente sin `unsafe-eval`.
- **Mitigación:** Verificar las cabeceras de la URL de producción tras cada despliegue con un test automatizado.
- **Nota de certeza:** La ausencia se confirma en el repositorio; un CDN externo podría añadirlas, por lo que debe verificarse en producción antes de declararlo como fallo efectivo.

### SEC-003 — Validar el locale antes de importarlo y de escribir la cookie

- **Severidad:** Baja
- **Ubicación:** `src/i18n/request.ts:6-10`, `src/services/locale.ts:11-12`
- **Evidencia:** `NEXT_LOCALE` se toma directamente de cookies y se interpola en `import(\`../../messages/${locale}.json\`)`; `setUserLocale` acepta cualquier `string` y la guarda sin lista permitida.
- **Impacto:** Un request con una cookie manipulada puede llevar a imports inexistentes y respuestas 500; deja que entrada no confiable influya en la resolución del módulo. No hay evidencia de lectura arbitraria de archivos con el empaquetado actual.
- **Corrección:** Definir `const locales = ['en', 'es'] as const`, usar un type guard y aplicar `en` ante cualquier valor fuera de esa lista. Centralizar también los atributos de la cookie (`path`, `sameSite`, `secure` sólo en producción).
- **Mitigación:** Añadir pruebas para `NEXT_LOCALE` inválido y para cada idioma soportado.

## Controles revisados sin hallazgo

- No se encontraron `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `document.write`, `fetch`, `localStorage`, `postMessage`, secretos, ni variables `NEXT_PUBLIC_*` en el código revisado.
- Los seis enlaces que abren una pestaña nueva incorporan `rel="noopener noreferrer"` (`src/app/components/ProjectsSection.tsx:35-119`).
- `.env*`, claves PEM y `.vercel` están ignorados (`.gitignore:25,33-37`).
- No hay Route Handlers, Server Actions de negocio, uploads, auth ni rutas API que requieran controles de autorización/CSRF adicionales.

## Estructura y calidad

- `src/app/page.tsx` concentra shell, hero, cambio de idioma y composición; separar `Hero`, `LanguageSwitcher` y `Footer` hará el crecimiento más sostenible.
- `ProjectsSection.tsx` repite tres tarjetas y enlaza datos con índices de traducción; debe convertirse en un arreglo tipado de proyectos para evitar enlaces/íconos inconsistentes.
- `src/app/components/ClientCanvas.tsx` no se usa; eliminarlo o reutilizarlo para evitar duplicación del Canvas.
- La página fuerza render dinámico (`src/app/page.tsx:3`) y lee cookies, por lo que `/` pierde la oportunidad de ser estática/CDN-cacheable. El locale puede resolverse por segmento de ruta (`/en`, `/es`) o debe justificarse este costo.
- `README.md` contiene marcadores de conflicto Git (`<<<<<<< HEAD` en la línea 1 y `>>>>>>>` al final) y no documenta instalación, scripts, arquitectura ni despliegue.
- El script `lint` usa `next lint`, deprecado desde Next 15.5; migrar a `eslint .` y añadir scripts `typecheck` y `test`.
- La máquina evaluada usa Node `18.20.8`; herramientas actuales como `react-doctor` requieren Node `20.19+`. Declarar `engines` y fijar la versión mediante `.nvmrc` o Volta.

## Diseño, accesibilidad y rendimiento

- La dirección visual (espacio, fondo animado y tipografía limpia) es coherente, pero el hero no ofrece navegación, CTA, prueba de experiencia ni un canal de contacto. Para un portafolio, la conversión hacia contacto/proyectos debe ser la prioridad.
- El Canvas se carga con 2,500 estrellas y el home tiene 384 kB de First Load JS. Cargarlo dinámicamente, reducir densidad según dispositivo y respetar `prefers-reduced-motion`; ofrecer una alternativa estática para usuarios con movimiento reducido y equipos modestos.
- El selector de idioma tiene icono pero no `aria-label`, y el texto/estado no comunica claramente la acción esperada. Añadir `aria-label`, `aria-pressed` si aplica y foco visible.
- Las tarjetas de proyecto carecen de imagen/captura, resultados medibles, rol y contexto. El tercer proyecto contiene texto, demo y repo de relleno/incorrectos (`example.com` y enlace al proyecto de piano), lo que reduce credibilidad de manera perceptible.
- El footer está codificado en español y 2025 aunque existe una clave `rights` de traducción, cuya versión inglesa también conserva texto en español (`messages/en.json:39`).
- El contraste de textos grises sobre el fondo oscuro y los estados de foco deben medirse contra WCAG AA; el diseño actual no define un estilo de `:focus-visible`.

## Plan recomendado

1. **Urgente — seguridad y plataforma.** Actualizar Next.js/next-intl y lockfile de forma controlada; incorporar `engines` Node 20.19+; añadir CI reproducible (`npm ci`, audit, lint, typecheck, build).
2. **Alta — endurecimiento mínimo.** Implementar allowlist de locale, pruebas de cookie inválida y cabeceras de seguridad. Publicar primero CSP Report-Only y revisar violaciones.
3. **Alta — arquitectura y rendimiento.** Extraer componentes de la página, modelar proyectos con datos tipados y eliminar código sin uso. Decidir si i18n cambia a rutas para recuperar caché estática. Medir Lighthouse antes/después y reducir el coste del Canvas.
4. **Media — experiencia de portafolio.** Rediseñar el hero con propuesta de valor, CTAs a proyectos/contacto y navegación; sustituir la tercera tarjeta por un caso real; añadir capturas optimizadas, rol, stack, impacto y enlaces correctos.
5. **Media — accesibilidad y pulido.** Añadir navegación semántica, estilos de foco, etiquetas accesibles, `prefers-reduced-motion`, pruebas responsive y correcciones completas de i18n/footer.
6. **Cierre.** Ejecutar audit limpio o con excepciones justificadas, build, pruebas e inspección visual desktop/móvil; verificar en producción cabeceras, CSP y Core Web Vitals.

## Verificación realizada

- `npm ci` completó con lockfile reproducible.
- `npm run build` completó correctamente y generó `/` con 384 kB de First Load JS.
- `npm audit --omit=dev` detectó 6 vulnerabilidades de producción.
- La inspección visual local confirmó hero, secciones y tarjetas; la ruta `/test` también se compila.
- `react-doctor` no se pudo ejecutar porque Node 18.20.8 no satisface el mínimo de la herramienta (20.19+).
