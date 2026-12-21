# Tarjetas de Trello · Sprint 1 · Luis (HU-06 a HU-10)

## 1. Pegado rápido (crea las 5 tarjetas de una vez)

En la lista **En revisión**, pulsa "Añadir una tarjeta", pega estas 5 líneas y elige
**"Crear 5 tarjetas"** cuando Trello lo pregunte:

```
HU-06 Sede y cómo llegar
HU-07 Conferencistas invitados
HU-08 Avales y aliados
HU-09 Fechas clave
HU-10 Reglas de participación
```

Etiqueta sugerida para las cinco: **Esperando datos** (amarilla).
Miembro: Luis. Adjunto en cada una: el informe PDF o el enlace del repo
https://github.com/LUCHOMAN0529/sprint-luis-contenido

## 2. Descripción y checklist de cada tarjeta

Abre cada tarjeta, pega el texto en **Descripción** y crea un checklist con los puntos.
Truco: si pegas varias líneas a la vez en un ítem del checklist, Trello crea un ítem por línea.

---

### HU-06 Sede y cómo llegar

**Descripción**
Componente listo (src/sections/Sede). Los botones de Google Maps y Waze y el mapa se activan solos cuando se llena `busquedaMapa` en src/data/sede.ts.
Faltan datos de **Logística**.

**Checklist "Código"**
```
Componente Sede programado
Se ve bien en celular (360 px) y computador
Botones Maps/Waze desactivados mientras falte la dirección
```
**Checklist "Datos pendientes (Logística)"**
```
Nombre de la sede confirmado
Dirección exacta de los salones
Rutas o estaciones de transporte público
Parqueadero y costo
Accesos para movilidad reducida
Probar Cómo llegar desde el celular (Maps y Waze)
```

---

### HU-07 Conferencistas invitados

**Descripción**
Componente listo (src/sections/Conferencistas). Para agregar un ponente basta añadirlo a src/data/conferencistas.ts; sin foto sale una silueta. Biografía máx. 80 palabras.
Faltan datos de **cada capítulo, vía Presidencia de la Rama** (los DLP se solicitan en diciembre).

**Checklist "Código"**
```
Tarjeta con foto, cargo, tema y biografía desplegable
Silueta cuando no hay foto
Ver biografía abre y cierra
```
**Checklist "Datos pendientes (Capítulos / Presidencia)"**
```
Nombre de cada ponente confirmado
Foto de cada ponente
Cargo, institución y país
Título de la conferencia
Biografía de máximo 80 palabras
```

---

### HU-08 Avales y aliados

**Descripción**
Componente listo (src/sections/Avales). Ya cargados: Rama, Universidad, 7 sociedades y WIE con sus enlaces. Logos en SVG o WebP de menos de 100 KB en src/assets/avales/, en su franja aparte (nunca junto al logo del congreso).
Faltan datos de **Presidencia de la Rama**.

**Checklist "Código"**
```
Grupos Organiza / Capítulos participantes
Cada aval abre su sitio en otra pestaña
Sin logo se muestra el nombre
```
**Checklist "Datos pendientes (Presidencia de la Rama)"**
```
Logos de la Rama, la Universidad y las sociedades
Permiso de uso de cada logo
Enlace de la Rama
Patrocinadores (si se confirman)
```

---

### HU-09 Fechas clave

**Descripción**
Componente listo (src/sections/FechasClave). 6 fechas oficiales cargadas; congreso del 16 al 18 de junio de 2027; inauguración 8:30 a. m. (hora de Colombia). Las fechas pasadas salen tachadas y la próxima resaltada.
Falta un dato del **Comité científico**.
Acordar con Adam: la cuenta regresiva (HU-02) importa `INAUGURACION` de src/data/fechas.ts.

**Checklist "Código"**
```
Línea de tiempo con estados (cerrada, próxima, por definir)
Rango de fechas "16 al 18 de junio de 2027"
Pruebas automáticas pasan (10/10)
```
**Checklist "Pendientes"**
```
Fecha de apertura de la convocatoria (Comité científico)
Adam usa INAUGURACION de fechas.ts en la cuenta regresiva
```

---

### HU-10 Reglas de participación

**Descripción**
Componente listo (src/sections/Reglas). Cargado: pago previo, sin reembolso, resumen de 2 a 4 páginas, revisión doble ciego, ISBN y DOI, premios. Enlace a la guía de autores de Andrés (#guia-autores).
Faltan datos del **Comité científico**.

**Checklist "Código"**
```
Bloques de reglas con los datos oficiales
Enlace a Plantilla y guía para autores
Botón de PDF que se activa al subir el archivo
```
**Checklist "Pendientes"**
```
Idioma de los trabajos (Comité científico)
Número máximo de autores (Comité científico)
PDF de reglas en frontend/public/
Aprobación final del texto (Comité científico)
Andrés confirma el id guia-autores de su sección
```

---

## 3. Tarjeta de integración (opcional, en "Por hacer")

**Integrar HU-06 a HU-10 al repo del equipo**
```
Crear la rama luis/sprint1-contenido en el repo de Laura
Copiar sections, data, styles y pruebas dentro de frontend/
Agregar las 5 secciones en App.tsx (cuando Adam lo tenga)
npm run build y npm run lint sin errores
Abrir pull request para revisión de Laura
```

## Cuándo mover las tarjetas

- **En revisión**: código terminado (estado actual de las cinco).
- **Hecho**: solo cuando la tarjeta no tenga ningún PENDIENTE y estén marcadas las pruebas manuales.

---

# Sprint 2 · Luis (en "Por hacer")

```
HU-18 Preinscripción en ventana modal
HU-19 Cambiar de plan dentro de la ventana
HU-20 Validación del formulario
HU-21 Confirmación en pantalla
```
Dependencias a anotar en las tarjetas:
- HU-19 usa las tarifas de Adam (HU-16, HU-17).
- HU-21 va con el correo de confirmación (HU-22) y el guardado en servidor (HU-23) de Andrés.

# Sprint 3 · Luis (en "Por hacer")

```
HU-40 Versión en inglés
```
Nota: los textos de las secciones de Luis ya están separados en src/data/, lo que facilita traducirlos.
