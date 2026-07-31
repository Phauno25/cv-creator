# CV Creator

CV Creator es una aplicación web para armar un currículum profesional desde el navegador, ver los cambios en tiempo real y descargar el resultado listo para compartir. Esta primera versión funciona completamente del lado del cliente: no requiere una cuenta y conserva la información en el almacenamiento local del navegador.

## Funcionalidades del MVP

- Edición de perfil y contacto, con foto por URL, teléfono internacional y enlace opcional a WhatsApp.
- Resumen profesional y experiencias laborales reordenables, con logros, etiquetas y logos.
- Competencias separadas en habilidades, herramientas e idiomas.
- Enlaces a GitHub, LinkedIn, Behance, Dribbble y portfolio personal.
- Vistas de editor, pantalla dividida y preview, sincronizadas con la URL.
- Ocho temas incluidos y un modo personalizado para ajustar colores y tipografías.
- Variantes visuales para PDF y web.
- Guardado automático en `localStorage`.
- Exportación a PDF A4 y a un archivo HTML autónomo.
- Interfaz responsive y accesible, pensada para escritorio y dispositivos móviles.

## Tecnologías

- React 19 y TypeScript
- Vite 8
- Tailwind CSS 4
- shadcn / Base UI
- Lucide React
- html2canvas-pro y jsPDF
- pnpm

## Ejecutar el proyecto

Requisitos: Node.js compatible con Vite 8 y pnpm 11.

```bash
pnpm install
pnpm dev
```

Vite mostrará en la terminal la URL local de desarrollo.

## Scripts disponibles

```bash
pnpm dev      # inicia el servidor de desarrollo
pnpm lint     # analiza el código con Oxlint
pnpm build    # valida TypeScript y genera el build de producción
pnpm preview  # sirve localmente el build generado
```

## Cómo está organizado

```text
src/
├── components/
│   ├── editor/       # formularios y edición de cada sección
│   ├── preview/      # composición y personalización del CV
│   └── ui/           # componentes base de shadcn
├── hooks/            # navegación entre vistas
├── lib/              # modelo, persistencia, temas y exportadores
├── themes/           # presets visuales del currículum
├── App.tsx           # estado y coordinación principal
└── index.css         # entrada de estilos
```

La aplicación mantiene un único documento de CV en React y lo persiste con la clave versionada `cv-creator:document:v1`. No existe un backend: la información permanece en el dispositivo y el navegador donde se edita.

## Agregar un tema

Creá un archivo CSS dentro de `src/themes/`. Los temas se descubren automáticamente durante el build. Cada archivo debe definir sus variables `--cv-*` en:

- `:root`, para la versión PDF.
- `.dark`, para la versión web.

La etiqueta, el orden y la visibilidad opcional se pueden configurar en `CV_THEME_METADATA`, dentro de `src/lib/cv-themes.ts`.

## Exportaciones

La descarga PDF renderiza la vista previa en formato A4 desde el navegador. La exportación HTML genera un documento independiente con los estilos incluidos, enlaces saneados e imágenes embebidas cuando el origen lo permite.

Las imágenes externas deben ser públicas y permitir CORS para garantizar que también aparezcan en el PDF o queden embebidas en el HTML.

## Estado del proyecto

El proyecto se encuentra en su primera versión funcional (MVP). Todavía no incluye backend, sincronización entre dispositivos ni una suite de tests automatizados.

## Autor

Creado por [Pablo Coronel](https://pablocoronel.dev).

## Licencia

MIT.
