# Título

Sprints 1 a 3 de Luis: secciones HU-06 a HU-10, preinscripción (HU-18 a HU-21) y versión en inglés (HU-40)

(Si el PR del Sprint 1 ya está abierto con esta rama, no abras otro: los commits nuevos aparecen solos en ese PR. Solo cambia el título y pega esta descripción.)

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

## Sprint 2 · Preinscripción en ventana modal (HU-18 a HU-21)

- `components/Preinscripcion.jsx`: ventana (`<dialog>`) que se abre desde «Preinscríbete» (hero y menú) y desde el botón «Preinscribirme» de cada tarifa, con esa tarifa ya elegida (HU-18).
- HU-19: se puede cambiar de tarifa dentro de la ventana sin perder lo escrito. Si elige la tarifa de miembro, pide el vínculo (IEEE o Unisimón) y, si es IEEE, el número de membresía.
- HU-20: validación de cada campo al salir de él y al enviar. Arriba aparece un resumen de errores que recibe el foco; cada error queda enlazado a su campo para el lector de pantalla.
- HU-21: pantalla de confirmación con un código `TC27-XXXXXX`, el resumen y los pasos que siguen.
- Lógica en `lib/preinscripcion.js` (validación, cambio de plan, precio vigente) y textos en `data/preinscripcion.js`.
- La ventana envía los datos al backend (`ENDPOINT_PREINSCRIPCION = '/api/preinscripciones'`, ver la parte de Wompi). Si se cambia por `'PENDIENTE'`, la ventana funciona sin backend en modo de prueba: valida y confirma, pero no envía nada y lo dice en pantalla.
- El aviso de privacidad es el borrador del paquete y se muestra marcado «en revisión por la Oficina Jurídica».
- Cambios en archivos de Adam: `Hero.jsx` y `Navbar.jsx` (los botones van a `#preinscripcion`), `Tarifas.jsx` («Preinscripción en línea · próximamente» pasa a ser el botón «Preinscribirme») y `App.jsx`.

## Sprint 3 · Versión en inglés (HU-40)

- Botón ES/EN en el menú, también visible en celular. Recarga la página con `?lang=en` o `?lang=es`, conserva la sección donde estaba la persona y recuerda la elección para la próxima visita.
- Cambian `<html lang>`, el título de la pestaña y la descripción.
- Textos de botones y etiquetas en `i18n/ui.js` (español e inglés juntos). Datos en inglés en `data/en/`: toman fechas, precios e ids de los archivos en español, así una fecha o un precio se cambia en un solo lugar.
- Los componentes leen los datos desde `i18n/contenido.js`, que entrega el idioma de la página.
- Fechas y precios con formato en inglés: «August 19, 2027», «$55,000».
- La preinscripción también está traducida. En inglés, el aviso de privacidad aclara que es una traducción no oficial y que prevalece el español. El formulario envía el idioma elegido.
- `pruebas/idioma.test.js` revisa que cada texto en español tenga su versión en inglés y que no cambie ningún dato.
- Toca todos los componentes de Adam, pero solo para cambiar el texto fijo por `ui.…`; su diseño y su lógica quedan igual.

## Pago con Wompi en modo sandbox (pruebas, sin dinero real)

- Los datos del pagador siguen el formato de Wompi: indicativo aparte del teléfono y documento CC, CE, PP, DNI u OTHER.
- `backend/src/`: API en Express.
  - `POST /api/preinscripciones` guarda la preinscripción y da el código.
  - `POST /api/preinscripciones/:codigo/pago` da monto, referencia y **firma de integridad**. La firma se calcula en el servidor, así el secreto nunca llega al navegador.
  - `POST /api/preinscripciones/:codigo/verificar` confirma la transacción con el API de Wompi.
  - `POST /api/wompi/eventos` es el webhook, y revisa el checksum.
- El precio y las reglas se leen de `frontend/src/` y no se repiten. Si las llaves no son de sandbox, el servidor no arranca.
- Las preinscripciones se guardan en `backend/datos/preinscripciones.json`, que está fuera de git. **Para producción hay que pasarlas a una base de datos.**
- Las llaves van en `backend/.env`, que no se sube a GitHub. El modelo de variables está en `backend/.env.example`.
- Pruebas: `cd backend && npm test` (9).
- **Probado con la cuenta sandbox del tesorero (Jimmy):** un pago aprobado de $95.000 con referencia `TC27-…-1` y tarjeta de prueba 4242.

## Pedidos de la Rama (Jimmy, diciembre de 2026)

- **Coautores:** la preinscripción tiene la opción «coautor (colaborador de un autor)». Autor y coautor escriben el título del trabajo. Máximo 2 autores por trabajo y los dos pagan.
- **Reglas:** máximo 2 autores, idioma español o inglés, y el botón del PDF descarga el formato IEEE que mandó la Rama.
- **Tarifa de miembro solo para miembros IEEE:** se quitó la opción «Soy de la Universidad Simón Bolívar» y el número de membresía es obligatorio. La IEEE no aprobó su validador, así que la Rama definió reglas propias: solo números, una regla secreta que va en el `.env` (`MEMBRESIA_PREFIJOS`, no está en el código) y ningún número repetido. Si no pasa, solo dice «Membresía no existente». La Rama también puede rechazar una membresía a mano (ver `backend/LEEME.md`): en ese caso se cobra la tarifa de no miembro y la persona paga la diferencia.
- **Pago por cuotas:** después de enviar la preinscripción, la persona elige entre pago completo o por cuotas (una por mes, todas antes del 1 de agosto de 2027). Antes de abrir Wompi aparece un aviso en pantalla, «El monto pagado no es reembolsable», con la política de pagos (breve) y el botón **Aceptar y pagar**. Para la siguiente cuota vuelve con su código y su documento.
- **Estados:** **preinscrito** mientras falte plata o falte verificar la membresía, e **inscrito** cuando todo está completo. Los correos de cada estado ya están escritos, pero no se envían hasta que se defina la cuenta de correo.

## Cambios en archivos de Adam (Sprint 1, por la fecha nueva: 19 de agosto de 2027, un solo día)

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
5. Preinscripción: abrirla desde el hero y desde una tarifa, enviar vacío (salen los errores), cambiar de tarifa, llenar y enviar (sale la confirmación). Cerrar con Esc.
6. Inglés: tocar «EN» en el menú, recorrer la página y la preinscripción, y volver con «ES».
7. `npm run build` y `npx -y -p vitest vitest run pruebas` (30 pruebas). Para el pago: `cd backend && npm install && npm run dev` con las llaves en `backend/.env`, y pagar con la tarjeta de prueba 4242 4242 4242 4242.

## Pendiente (no es del código)

- HU-07: los conferencistas llegan el próximo mes. Mientras tanto se ve «Próximamente».
- HU-08: permiso de la Presidencia de la Rama para usar los logos, y el enlace de la Rama. En `data/congreso.js` hay un comentario que dice «no se usa el logo de IEEE ni el de ninguna sociedad»: confirmar si eso aplica también a la franja de avales.
- HU-09: fecha de apertura de la convocatoria (sale «Por definir»).
- HU-10: decidir cuál formato vale, si el IEEE de la Rama (dos columnas, con autores) o la plantilla anónima propia; hoy están los dos botones. Confirmar el idioma. El formato para autores trae tres indicaciones para que el comité las confirme: versión anónima para la revisión doble ciego, aval de ética si hay datos de personas e imágenes de al menos 300 ppp.
- Wompi: la cuenta es la del tesorero de la Rama (Jimmy). Antes de cobrar de verdad, la Presidencia de la Rama debe confirmar que el dinero llega a esa cuenta, y hay que cambiar los textos que dicen «el cobro lo hace la Universidad Simón Bolívar» (también en el aviso de privacidad). Falta además la URL de eventos (webhook) cuando el backend esté publicado, una base de datos en lugar del archivo JSON y regenerar las llaves de prueba. Revisar con Laura que el backend le sirva así.
- HU-18 a HU-21: que Jurídica apruebe el aviso de privacidad. En enero de 2027 otro comité manda los campos definitivos (Excel) y una maqueta (Canva) de la preinscripción.
- Cuotas y membresía: definir la cuenta que envía los correos, aprobar la política de pagos (borrador) y poner `ADMIN_TOKEN` y `MEMBRESIA_PREFIJOS` en el `.env` del servidor.
- HU-40: revisar la traducción con alguien del comité. El logo del menú y el formato para autores siguen en español.
- Sede: el mapa busca «Universidad Simón Bolívar Sede 3, Barranquilla». Con la dirección marcaba el Teatro José Consuegra Higgins.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01RLtRi2USzUszZZb7LnPPLJ
