# Frontend — Tecnologías Convergentes 2027 (mock-up React + Vite)

Portada del I Congreso Internacional Tecnologías Convergentes, con el layout de la
referencia (rejilla oscura, pieza central con "alas", corchetes HUD a los lados,
texto que se decodifica y cajas de info en las esquinas) y la paleta del logo.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # sale a dist/
```

## Fecha (un solo lugar)

`src/data/congreso.js` → `fechaISO: '2027-08-26T08:30:00-05:00'`
(jueves 26 de agosto de 2027, 8:30 a. m., hora de Colombia). La cuenta regresiva,
los textos de fecha y el corchete derecho salen de ese archivo.

## Paleta (tomada del SVG del logo)

| Token        | Color     | Uso                                        |
| ------------ | --------- | ------------------------------------------ |
| `--navy`     | `#082957` | base de los fondos                         |
| `--blue`     | `#068BCB` | órbitas, rejilla, brillos (`--cyan` #3FB8F0) |
| `--blue-700` | `#074578` | luces de fondo                             |
| `--gold`     | `#FDAF1D` | CTA, segundos, foco del teclado            |
| `--gold-200` | `#FDDD9C` | degradado de «CONVERGENTES»                |

## Responsive

La composición depende de la **forma** de la pantalla, no del dispositivo:

| Composición    | Cuándo                                                        | Qué cambia                                                  |
| -------------- | ------------------------------------------------------------- | ----------------------------------------------------------- |
| A · Panorámica | desde 1024 px de ancho y más de 560 de alto                   | corchetes a los lados y cajas en las esquinas               |
| B · Vertical   | más alta que ancha (o casi cuadrada), o menos de 640 px de ancho | una columna; en tabletas altas las cajas van en una fila |
| C · Apaisada   | 640–1023 px de ancho, o 560 px de alto o menos                | ícono a la izquierda y texto a la derecha                   |

- `--u` (en `tokens.css`) es la escala: 1u = 1px en 1440×900 y crece o encoge con el ancho **y** el alto. Para agrandar o achicar todo, se cambia ahí.
- La pieza central ocupa el alto que sobra (`container-type: size` + `cqh`), por eso el título, la cuenta regresiva y los botones no se salen de la pantalla.
- El menú pasa a botón por debajo de 960 px y siempre en vertical. El corte está en `nav.css` y en `Navbar.jsx` (`MENU_QUERY`): si cambias uno, cambia el otro.
- Los cortes están en `em` para que también respondan al tamaño de letra del navegador.
- Se respetan la muesca y la barra de gestos (`viewport-fit=cover` + `env(safe-area-inset-*)`).

Medido en Edge con las medidas de DevTools, sin scroll horizontal ni vertical:

- **Escritorio:** 1920×1080, 1440×900, 1366×768, 1280×720, 1128×634, 1024×768 y 800×600, también restando 127 px de alto por las barras del navegador.
- **Teléfonos y plegables (vertical y horizontal):** iPhone SE, 16 y 16 Pro Max; Pixel 9, 9 Pro y 10; Galaxy A55; Pixel 9 Pro Fold y Galaxy Z Fold 6, cerrados y abiertos.
- **Tabletas y pantallas:** iPad Mini, iPad Pro 13, Surface Pro 10 (vertical y horizontal) y Nest Hub Max.
- **Grandes:** 2560×1080, 2560×1440, 3440×1440 y 3840×2160.

En ventanas muy pequeñas (menos de 640 px de ancho y menos de unos 540 de alto) hay scroll vertical.
Las capturas están en `mockups/` (`vista-general.jpg` las reúne).

## De la referencia al congreso

| Referencia                     | Aquí                                                                  |
| ------------------------------ | --------------------------------------------------------------------- |
| Chaqueta 3D                    | Ícono oficial (versión blanca, sin cambios ni animación)               |
| Alas grises                    | Pistas de circuito + electrocardiograma que convergen al centro        |
| Corchetes laterales            | 3 pilares · fecha e inauguración                                       |
| Texto cifrado                  | «I Congreso Internacional · 2027» y el título se decodifican           |
| SHOP NOW                       | Cuenta regresiva + «Preinscríbete» / «Ver convocatoria»                |
| Cajas EST.2022 / SHIPPING      | Cifras + memorias ISBN/DOI · sede y coordenadas                        |
| CART [ 0 ]                     | PREINSCRÍBETE [ → ]                                                     |

## Criterios de las historias que ya cumple

- **HU-01**: nombre, edición, subtítulo, fecha, inauguración y ciudad; CTA principal y secundario; logo sin cambios y sin «IEEE» al lado; sin desbordamiento desde 320 px.
- **HU-02**: días/horas/min/seg hasta la inauguración (UTC−5), cada segundo, «¡El congreso ya comenzó!» al llegar a cero.
- **HU-30/31**: menú fijo que toma fondo al desplazarse, «Saltar al contenido», menú de botón hasta 960 px y en vertical, con `aria-expanded`, Esc y cierre al elegir.
- **HU-35**: partículas doradas y cian que convergen, luces flotantes, título por líneas, brillo en el CTA, dígitos que caen; todo se apaga con «reducir movimiento»; las partículas se pausan fuera de pantalla o con la pestaña oculta; el logo no se anima.
- **HU-36/37**: foco dorado visible, botones y enlaces de 44 px o más en pantallas táctiles, sin scroll horizontal de 320 a 3840 px.
- **HU-38**: JS de 75 KB gzip; fuentes servidas desde el propio dominio (`@fontsource`).

## Estructura

```
src/
  data/congreso.js          ← fechas y textos (también las usa Fechas clave)
  data/fechas.js  reglas.js  sede.js  conferencistas.js  avales.js  pendiente.js
                            ← datos de las secciones HU-06 a HU-10 (lo que falta dice PENDIENTE)
  assets/avales/*.webp      ← logos de la Rama, la Universidad y los capítulos (HU-08)
  hooks/useCountdown.js     ← cuenta regresiva alineada al segundo
  hooks/useReducedMotion.js
  components/
    Navbar.jsx  Hero.jsx  HeroVisual.jsx
    PulseWings.jsx          ← alas de circuito/ECG (SVG generado)
    OrbitRings.jsx          ← dial y órbitas alrededor del ícono
    ParticleField.jsx       ← canvas de partículas
    ScrambleText.jsx  Countdown.jsx  HudFrame.jsx  InfoBox.jsx  Icons.jsx
    Seccion.jsx  Pendiente.jsx  ← envoltura y aviso de dato pendiente
    FechasClave.jsx  Reglas.jsx  Conferencistas.jsx  Sede.jsx  Avales.jsx  ← HU-09, 10, 07, 06, 08
  styles/tokens.css  nav.css  hero.css  secciones.css
pruebas/datos-sprint1.test.js  ← npx -y -p vitest vitest run pruebas
public/brand/               ← logos oficiales (copias sin modificar)
```
