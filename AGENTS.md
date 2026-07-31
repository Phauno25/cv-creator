# AGENTS.md

## Propósito del proyecto

CV Creator es una SPA para crear, previsualizar y exportar un currículum desde el navegador. El MVP funciona completamente del lado del cliente: no tiene backend, autenticación ni base de datos remota. Los datos se guardan en `localStorage` y se pueden descargar como PDF o como un HTML autónomo.

La interfaz y los mensajes para el usuario están en español rioplatense. Conservá ese tono al agregar o modificar textos visibles.

## Stack y comandos

- React 19, TypeScript 6 y Vite 8.
- Tailwind CSS 4 mediante `@tailwindcss/vite`.
- Componentes shadcn con estilo `base-nova`, construidos sobre Base UI.
- Iconos de Lucide.
- `html2canvas-pro` y `jsPDF` para la exportación a PDF.
- Gestor de paquetes: pnpm 11. Usá `pnpm` y no generes lockfiles de npm o Yarn.

Comandos habituales:

```bash
pnpm install
pnpm dev
pnpm lint
pnpm build
pnpm preview
```

No hay una suite de tests automatizados en el MVP. Para cerrar un cambio, ejecutá al menos `pnpm lint` y `pnpm build`, además de una comprobación manual proporcional al área modificada.

## Mapa del código

- `src/App.tsx`: estado raíz del `CvDocument`, persistencia, título de página y acciones de exportación.
- `src/lib/cv-data.ts`: tipos del dominio y documento vacío. Es la fuente de verdad del modelo de datos.
- `src/lib/cv-storage.ts`: lectura, normalización y guardado versionado en `localStorage`.
- `src/hooks/use-cv-view-history.ts`: sincroniza las vistas `edit`, `split` y `preview` con `?view=` y el historial del navegador.
- `src/components/editor/`: formularios controlados para perfil, resumen, experiencia, competencias y extras.
- `src/components/preview/`: composición visual del CV y personalizador de temas.
- `src/lib/cv-themes.ts`: descubrimiento y carga de temas CSS.
- `src/lib/cv-theme-customization.ts`: variables editables y normalización del tema personalizado.
- `src/themes/`: presets de color y tipografía del CV.
- `src/lib/export-cv-pdf.ts` y `src/lib/export-cv-html.ts`: exportadores basados en el DOM de la vista previa.
- `src/components/ui/`: primitives de shadcn. Evitá modificarlas si el cambio pertenece a una feature; preferí componerlas desde `editor/` o `preview/`.
- `src/app-theme.css`: tokens de la aplicación. No confundirlos con los tokens propios del CV en `src/themes/`.

El alias `@/` apunta a `src/` y debe preferirse para imports internos.

## Contratos importantes

### Estado y persistencia

- `App` mantiene un único `CvDocument`; las secciones reciben valores y callbacks controlados.
- Actualizá objetos y arrays de forma inmutable.
- La clave actual es `cv-creator:document:v1` y el payload incluye `version` y `document`.
- Si cambia `CvDocument`, actualizá también `createEmptyCvDocument()` y la normalización defensiva de `cv-storage.ts`.
- Si el cambio rompe la forma persistida, incrementá la versión o implementá una migración explícita. No hagas que datos antiguos fallen silenciosamente.
- No agregues envío de datos o telemetría sin hacerlo explícito: la privacidad local es una propiedad central del MVP.

### Temas

- Los archivos `src/themes/*.css` se descubren automáticamente con `import.meta.glob`.
- Cada preset define variables `--cv-*` dentro de `:root` para la versión PDF y dentro de `.dark` para la versión web.
- `CV_THEME_METADATA` permite cambiar etiqueta, orden o visibilidad sin alterar el nombre del archivo.
- Al sumar o renombrar variables, mantené alineados los presets, `cv-theme-customization.ts` y los componentes de preview.
- El tema seleccionado y el tema personalizado viven actualmente en estado de `CvPreview`; no forman parte del documento persistido.

### Exportaciones

- Ambos exportadores dependen del elemento `#cv-preview-document`. Si cambiás ese id, actualizá PDF y HTML en el mismo cambio.
- PDF clona la preview a 832 px, espera fuentes e imágenes y la rasteriza en páginas A4. Revisá saltos, imágenes remotas/CORS y legibilidad en papel.
- HTML recopila el CSS cargado, intenta incluir imágenes como data URL y sanea protocolos de enlaces. Debe seguir siendo abrible como archivo independiente.
- La versión web puede usar colores oscuros; la UI advierte antes de descargarla como PDF. Conservá esa protección salvo decisión de producto explícita.

## Convenciones para cambios

- Mantené TypeScript estricto y evitá `any`.
- Preservá accesibilidad: labels asociados, nombres accesibles en controles con iconos, HTML semántico y navegación por teclado.
- Mantené las tres vistas y el comportamiento responsive; probá al menos un ancho móvil y uno desktop cuando cambies layout.
- No edites artefactos generados (`dist/`) ni dependencias (`node_modules/`, `.pnpm-store/`).
- Evitá refactors o reformateos masivos ajenos a la tarea. El código existente mezcla estilos con y sin punto y coma; seguí el estilo del archivo que tocás.
- Las URLs de imagen ingresadas por el usuario pueden fallar o no admitir CORS. Tratá esos casos sin bloquear el resto del CV.
- No introduzcas backend, routing completo o una librería global de estado salvo que el requerimiento lo justifique.

## Checklist manual sugerido

Según el cambio, comprobá:

1. Editar datos personales, resumen, experiencias, competencias y enlaces actualiza la preview inmediatamente.
2. Recargar la página restaura el documento guardado.
3. Atrás/adelante funciona entre `?view=edit`, `?view=split` y `?view=preview`.
4. Los presets y las variantes PDF/web se ven correctamente; el personalizador puede cambiar y restablecer valores.
5. PDF y HTML se descargan con el nombre configurado y conservan contenido, estilos, enlaces e imágenes.
6. `pnpm lint` y `pnpm build` terminan sin errores.
