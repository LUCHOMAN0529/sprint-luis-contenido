# Sprint 1 de Luis: HU-06 a HU-10

Componentes React (Vite + TypeScript) para el repositorio CongresoIEEE.
Compilan con `npm run build`, pasan `eslint` y 10 pruebas automáticas.
Datos cargados del Paquete Webmasters oficial (versión del 28 de noviembre de 2026).

## Qué trae

| Historia | Componente | Datos que debes llenar |
| --- | --- | --- |
| HU-06 Sede y cómo llegar | src/sections/Sede/ | src/data/sede.ts |
| HU-07 Conferencistas | src/sections/Conferencistas/ | src/data/conferencistas.ts |
| HU-08 Avales y aliados | src/sections/Avales/ | src/data/avales.ts (logos en src/assets/avales/) |
| HU-09 Fechas clave | src/sections/FechasClave/ | src/data/fechas.ts |
| HU-10 Reglas | src/sections/Reglas/ | src/data/reglas.ts (PDF en public/) |

Ningún dato del congreso está inventado: todo lo que falta dice PENDIENTE y se ve
resaltado en amarillo en la página. No marques una historia como Hecho mientras
le quede un PENDIENTE.

## Qué quedó cargado y qué falta

| Sección | Cargado del paquete | Sigue PENDIENTE | A quién pedirlo |
| --- | --- | --- | --- |
| HU-06 Sede | Auditorio Jorge Artel, Barranquilla, horario 8:00–12:00 y 14:00–17:00, aforo 200 | Dirección, mapa, indicaciones | Logística |
| HU-07 Conferencistas | Nada: los DLP se solicitan en diciembre | Nombres, fotos, biografías y títulos | Cada capítulo, vía presidencia de la Rama |
| HU-08 Avales | Rama, Universidad, 7 sociedades y WIE (nombres y enlaces) | Logos y permiso de uso; enlace de la Rama | Presidencia de la Rama |
| HU-09 Fechas | 6 fechas oficiales, congreso 19 de agosto de 2027, inicio 8:00 a. m. | Apertura de la convocatoria (propuesta febrero) | Comité científico |
| HU-10 Reglas | Pago previo, sin reembolso, 2 a 4 páginas, doble ciego, ISBN y DOI, premios | Idioma, máximo de autores, PDF, aprobación final | Comité científico |

Reglas de marca que respetan los componentes: colores y fuentes de `src/styles/tokens.css`
(copiado de 03_Marca), dorado y cian nunca como texto sobre blanco, logos de avales en
su propia franja y nunca «IEEE» junto al logo del congreso.

Para que se vean las fuentes oficiales, alguien (acordarlo con Adam) agrega en `frontend/index.html`:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
```

## Cómo copiarlo a tu clon

1. En tu clon: `git checkout -b luis/sprint1-contenido`
2. Copia las carpetas `frontend/src/sections`, `frontend/src/data`, `frontend/src/styles` y `frontend/pruebas`
   de este zip dentro de `frontend/` de tu clon. No copies nada encima de App.tsx.
3. Para verlo solo tú: copia también `src/App.ejemplo.tsx` y en `src/main.tsx` cambia
   temporalmente `import App from './App.tsx'` por `import App from './App.ejemplo.tsx'`.
   No subas ese cambio.
4. Cuando Adam tenga App.tsx con la lista de secciones, agrega solo tus líneas:
   ```tsx
   import Sede from './sections/Sede/Sede'
   // ... y <Sede /> donde vaya en la página
   ```
5. `npm run build` y `npm run lint` dentro de frontend/ antes de cada pull request.

## Pruebas automáticas (fechas y utilidades)

```
cd frontend
npm i -D vitest        # una sola vez; acordarlo con el equipo porque cambia package.json
npx vitest run pruebas
```

## Pruebas manuales antes de pasar a En revisión

- [ ] Todo se ve bien a 360 px (celular) y en computador.
- [ ] HU-06: Cómo llegar abre Google Maps con la dirección correcta desde el celular; Waze también.
- [ ] HU-07: agregar un conferencista a la lista aparece sin tocar el componente; sin foto sale la silueta; Ver biografía abre y cierra.
- [ ] HU-08: cada logo abre el sitio correcto en otra pestaña; logos de menos de 100 KB.
- [ ] HU-09: las fechas pasadas salen tachadas y la próxima resaltada (para probar: `<FechasClave hoy="2027-02-01" />`).
- [ ] HU-10: el enlace a la guía de autores llega a la sección de Andrés; el PDF descarga.
- [ ] Ninguna imagen sin texto alternativo; ningún PENDIENTE visible.

## A acordar con el equipo

- Adam (HU-02 cuenta regresiva) importa `INAUGURACION` de `src/data/fechas.ts` (19 de agosto de 2027, 8:00 a. m., hora de Colombia), para no tener dos fechas distintas.
- Andrés: id de su sección de plantilla y guía (por defecto `#guia-autores`).
- Estilos: cada sección usa CSS Modules, así no choca con App.css ni index.css.
