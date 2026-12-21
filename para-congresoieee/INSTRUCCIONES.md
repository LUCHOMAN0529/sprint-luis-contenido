# HU-06 a HU-10 listas para el repo CongresoIEEE (rama feat/hero-responsive)

Hecha sobre `feat/hero-responsive` con la misma organización y estilo del código
del hero: componentes en `src/components/`, estilos BEM en `src/styles/secciones.css`
(cargado en `main.jsx`), `HudFrame`, botones `.btn` e iconos del equipo.
Agrega archivos y cambia: `App.jsx` (imports y las 5 secciones debajo de
`<Hero />`), `main.jsx` (una línea: el CSS), `README.md` (la estructura),
`data/congreso.js` (fecha: 19 de agosto), `Hero.jsx` («1 día») e `index.html` (meta description).
No cambia `package.json`, `tokens.css`, `hero.css` ni `nav.css`.

![Página completa](captura-pagina-completa.png)

## Opción A · Con el parche (recomendada)

Desde la raíz del repo CongresoIEEE:

```bash
git checkout feat/hero-responsive
git pull
git checkout -b feat/secciones-contenido
git am para-congresoieee/secciones-contenido.patch   # ruta donde guardes el .patch
git push -u origin feat/secciones-contenido
```

Luego abrir el pull request hacia `feat/hero-responsive` (o la rama que diga Laura).

## Opción B · Copiando archivos

1. `git checkout -b feat/secciones-contenido`
2. Copiar la carpeta `frontend/` de aquí encima de `frontend/` del repo
   (trae los archivos nuevos y `App.jsx`, `main.jsx` y `README.md` ya editados).
3. `cd frontend && npm run build`
4. `git add -A && git commit -m "feat(contenido): secciones HU-06 a HU-10"` y push.

## Qué trae

| Historia | Componente | Datos |
| --- | --- | --- |
| HU-06 Sede y cómo llegar | `src/components/Sede.jsx` | `src/data/sede.js` |
| HU-07 Conferencistas | `src/components/Conferencistas.jsx` | `src/data/conferencistas.js` |
| HU-08 Avales y aliados | `src/components/Avales.jsx` | `src/data/avales.js` |
| HU-09 Fechas clave | `src/components/FechasClave.jsx` | `src/data/fechas.js` |
| HU-10 Reglas | `src/components/Reglas.jsx` | `src/data/reglas.js` |

- **Una sola fecha:** Fechas clave toma el congreso de `src/data/congreso.js`
  (`fechaISO` y `cifras.dias`), la misma que usa la cuenta regresiva. Para
  cambiar la fecha del congreso se cambia solo ahí.
- Lo que falta dice `PENDIENTE` y se ve resaltado en dorado. No se marca una
  historia como Hecho mientras le quede un PENDIENTE.
- Estilos: `src/styles/secciones.css` con clases BEM (`seccion__title`,
  `fechas__item--proxima`…) y las variables de `tokens.css` del equipo.
- `Seccion.jsx` es la envoltura común (etiqueta `// …` + título) y
  `Pendiente.jsx` pinta los datos que faltan.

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
