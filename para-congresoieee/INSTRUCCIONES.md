# HU-06 a HU-10 listas para el repo CongresoIEEE (rama feat/hero-responsive)

Versión en **JavaScript (JSX)** y con el **tema oscuro** del sitio, hecha sobre
`feat/hero-responsive`. Solo agrega archivos nuevos y 10 líneas en `App.jsx`
(imports y las 5 etiquetas debajo de `<Hero />`). No cambia `package.json`
ni los estilos del hero.

![Página completa](captura-pagina-completa.png)

## Opción A · Con el parche (recomendada)

Desde la raíz del repo CongresoIEEE:

```bash
git checkout feat/hero-responsive
git pull
git checkout -b luis/sprint1-contenido
git am para-congresoieee/luis-sprint1-contenido.patch   # ruta donde guardes el .patch
git push -u origin luis/sprint1-contenido
```

Luego abrir el pull request hacia `feat/hero-responsive` (o la rama que diga Laura).

## Opción B · Copiando archivos

1. `git checkout -b luis/sprint1-contenido`
2. Copiar la carpeta `frontend/` de aquí encima de `frontend/` del repo
   (solo trae archivos nuevos y `src/App.jsx`).
3. `cd frontend && npm run build`
4. `git add -A && git commit -m "feat(contenido): secciones HU-06 a HU-10"` y push.

## Qué trae

| Historia | Componente | Datos |
| --- | --- | --- |
| HU-06 Sede y cómo llegar | `src/sections/Sede/` | `src/data/sede.js` |
| HU-07 Conferencistas | `src/sections/Conferencistas/` | `src/data/conferencistas.js` |
| HU-08 Avales y aliados | `src/sections/Avales/` | `src/data/avales.js` |
| HU-09 Fechas clave | `src/sections/FechasClave/` | `src/data/fechas.js` |
| HU-10 Reglas | `src/sections/Reglas/` | `src/data/reglas.js` |

- **Una sola fecha:** Fechas clave toma el congreso de `src/data/congreso.js`
  (`fechaISO` y `cifras.dias`), la misma que usa la cuenta regresiva. Para
  cambiar la fecha del congreso se cambia solo ahí.
- Lo que falta dice `PENDIENTE` y se ve resaltado en dorado. No se marca una
  historia como Hecho mientras le quede un PENDIENTE.
- Estilos: CSS Modules + `sections/secciones.css`, usando las variables de
  `styles/tokens.css` del equipo (`--ink`, `--cyan`, `--gold`, `--line`…).

## Verificado

- `npm run build` sin errores.
- 10 pruebas: `cd frontend && npx -y -p vitest vitest run pruebas`
  (no instala nada en `package.json`).
- 1440×900 y 390×844 sin scroll horizontal ni errores en consola.

## Pendiente de acordar

- **Fecha:** `congreso.js` dice 26 al 28 de agosto de 2027 (igual que el paquete
  oficial). El equipo habló del 19 de agosto; si es así, se cambia `fechaISO`,
  `fechaTexto`, `dias` y `cifras.dias` en `congreso.js` y todo el sitio se
  actualiza.
- **Menú (Adam/Laura):** los anclas de estas secciones son `#fechas`, `#reglas`,
  `#conferencistas`, `#sede` y `#avales`.
- **Andrés:** su sección de guía para autores debe tener `id="guia-autores"`.
