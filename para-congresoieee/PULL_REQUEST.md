# Texto para el pull request (copiar y pegar en GitHub)

**Título:**

feat(contenido): secciones HU-06 a HU-10 y fecha del congreso: 19 de agosto de 2027

**Descripción:**

## Qué agrega
Las cinco secciones del Sprint 1 de Luis, debajo del hero:

| Historia | Componente | Datos |
| --- | --- | --- |
| HU-09 Fechas clave | `components/FechasClave.jsx` | `data/fechas.js` |
| HU-10 Reglas de participación | `components/Reglas.jsx` | `data/reglas.js` |
| HU-07 Conferencistas invitados | `components/Conferencistas.jsx` | `data/conferencistas.js` |
| HU-06 Sede y cómo llegar | `components/Sede.jsx` | `data/sede.js` |
| HU-08 Avales y aliados | `components/Avales.jsx` | `data/avales.js` |

## Cambio de fecha (afecta al hero)
El congreso queda el **jueves 19 de agosto de 2027**, un solo día, inauguración **8:00 a. m.** (confirmado por el equipo). Se cambió solo en `data/congreso.js` (`fechaISO`, `fechaTexto`, `dias`, `inauguracion`, `cifras.dias`), así se actualizan el hero, la cuenta regresiva y Fechas clave. Además:
- `Hero.jsx`: «1 día» en singular (antes decía «N días»).
- `index.html`: la meta description con la fecha nueva.

Ojo: las piezas del paquete con fecha (logos «con-fecha», imagen para compartir, banners) dicen 26–28 de agosto; el sitio usa los logos «sin-fecha», así que no se ven. La tarifa tardía del paquete va «hasta el 25 de agosto»: revisar con la fecha nueva (HU-16/17).

## Cómo está hecho
- Misma estructura y estilo que el hero: componentes en `src/components/`, estilos BEM en `src/styles/secciones.css` (cargado en `main.jsx`), `HudFrame`, botones `.btn` e `ArrowIcon`.
- Solo usa las variables de `tokens.css`; no cambia `tokens.css`, `hero.css`, `nav.css` ni `package.json`.
- Fechas clave toma la fecha del congreso de `data/congreso.js` (la misma de la cuenta regresiva).
- Lo que falta dice `PENDIENTE` y se ve resaltado en dorado.

## Cómo probar
1. `cd frontend && npm install && npm run dev`
2. Bajar por la página: Fechas clave, Reglas, Conferencistas, Sede y Avales.
3. Pruebas: `npx -y -p vitest vitest run pruebas` (10 pruebas).

Verificado: `npm run build` sin errores; sin scroll horizontal de 320 a 1920 px; botones y enlaces de 44 px o más; contraste mínimo 4,8:1.

## Pendiente (no bloquea)
- HU-07: la lista de ponentes está vacía a propósito y la sección muestra «Próximamente»; se llena el próximo mes.
- HU-08: los logos ya están (carpeta «Logos» del Drive de la Rama, en `src/assets/avales/`). Falta el permiso de uso de la Presidencia de la Rama y el enlace de la Rama.
- HU-09: fecha de apertura de la convocatoria.
- HU-10: idioma, máximo de autores y PDF.
- Menú: las secciones tienen `#fechas`, `#reglas`, `#conferencistas`, `#sede`, `#avales`. El botón «Ver convocatoria» del hero apunta a `#convocatoria`, que aún no existe: acordar si va a Fechas clave o a la sección de Andrés.
