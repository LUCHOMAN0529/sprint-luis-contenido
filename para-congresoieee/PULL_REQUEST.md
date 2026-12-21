# Título

Secciones HU-06 a HU-10: fechas clave, reglas, conferencistas, sede y avales

# Descripción (copiar desde aquí)

## Qué agrega

Las cinco historias de Luis del Sprint 1, con la misma estructura que las secciones de Adam (`.sec`, `SectionHead`, `Reveal`, `data-nav`):

| # | Sección | HU | Componente | Datos |
|---|---|---|---|---|
| 02 | Fechas clave (`#convocatoria`) | HU-09 | `components/FechasClave.jsx` | `data/fechas.js` |
| 02.2 | Reglas de participación | HU-10 | `components/Reglas.jsx` | `data/reglas.js` |
| 03 | Conferencistas invitados | HU-07 | `components/Conferencistas.jsx` | `data/conferencistas.js` |
| 06 | Sede y cómo llegar | HU-06 | `components/Sede.jsx` | `data/sede.js` |
| 07 | Avales y aliados | HU-08 | `components/Avales.jsx` | `data/avales.js` |

- `Seccion.jsx` envuelve las cinco con `SectionHead` de Adam. `Pendiente.jsx` resalta lo que todavía dice PENDIENTE.
- Estilos del contenido en `styles/secciones.css`, cargado en `main.jsx` después de los de Adam.
- El menú «Convocatoria» y el botón «Ver convocatoria» del hero ahora llegan a Fechas clave. Fechas y Reglas resaltan Convocatoria y Conferencistas resalta Programa (HU-30).
- Avales: logos de la carpeta «Logos» del Drive de la Rama, en WebP de menos de 30 KB (`assets/avales/`), sobre tarjetas claras.
- Reglas: botón que descarga `public/formato-autores-tc2027.docx`, el formato propio del congreso para presentar trabajos (estilo de conferencias IEEE, con las reglas escritas dentro).
- `pruebas/`: 10 pruebas de los datos (`npx -y -p vitest vitest run pruebas`), sin cambiar `package.json`.

## Cambios en archivos de Adam (por la fecha nueva: 19 de agosto de 2027, un solo día)

- `data/congreso.js`:
  - `fechaISO`, `fechaTexto`, `dias` e `inauguracion` con la fecha nueva, y `cifras.dias: 1`.
  - El texto de «El congreso» dice «Un día de conferencias…» y la cifra clave dice «día» en singular.
  - En Preguntas frecuentes, «¿Cuándo y dónde?» empieza con «El 19 de agosto…» y da el lugar: Auditorio Jorge Artel, tercer piso de la Sede 3 (Carrera 59 # 58-135).
- `Hero.jsx`: «1 día» en singular en la línea de cifras.
- `App.jsx`: orden Hero → El congreso → Capítulos → Fechas → Reglas → Conferencistas → Tarifas → Preguntas → Sede → Avales.
- `index.html`: la meta description dice la fecha nueva.

## Cómo probar

1. `cd frontend && npm install && npm run dev`
2. Bajar por toda la página y probar el menú «Convocatoria» y el botón «Ver convocatoria».
3. En Sede, abrir «Cómo llegar · Maps» y «Abrir en Waze» desde un celular.
4. En Reglas, descargar el formato para autores.
5. `npm run build` y `npx -y -p vitest vitest run pruebas` (10 pruebas).

## Pendiente (no es del código)

- HU-07: los conferencistas llegan el próximo mes. Mientras tanto se ve «Próximamente».
- HU-08: permiso de la Presidencia de la Rama para usar los logos, y el enlace de la Rama. En `data/congreso.js` hay un comentario que dice «no se usa el logo de IEEE ni el de ninguna sociedad»: confirmar si eso aplica también a la franja de avales.
- HU-09: fecha de apertura de la convocatoria (sale «Por definir»).
- HU-10: idioma y máximo de autores (Comité científico) y PDF de reglas. El formato para autores trae tres indicaciones para que el comité las confirme: versión anónima para la revisión doble ciego, aval de ética si hay datos de personas e imágenes de al menos 300 ppp.
- Sede: el mapa busca «Universidad Simón Bolívar Sede 3, Barranquilla». Con la dirección marcaba el Teatro José Consuegra Higgins.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01RLtRi2USzUszZZb7LnPPLJ
