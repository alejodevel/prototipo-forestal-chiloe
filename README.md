# Prototipo visual — Constructora Forestal Chiloé

Prototipo del sitio web, dirección de arte **Archipiélago**, hecho por **Volantín Creativo**.
Sitio estático (HTML + CSS), listo para revisar y para publicar en **GitHub Pages**.
El mismo HTML/CSS se traslada luego al child theme de WordPress.

---

## 1. Cómo verlo en tu computador

Abre **`index.html`** con doble clic (se abre en el navegador). Navega entre páginas con el menú.

## 2. Cómo poner las fotos

Todas las imágenes van dentro de **`assets/img/`**. Cada recuadro del prototipo muestra,
abajo a la izquierda, **el nombre exacto del archivo** que debes dejar en esa carpeta.
Cuando pongas un archivo con ese nombre, aparece solo en su lugar (no hay que tocar código).

> Formato recomendado: **.webp** (livianas y nítidas). Si tienes JPG, puedes convertirlas
> antes de subir. Las del plano pueden ser **.webp** o **.png**.

### Lista completa de imágenes a poner

**Marca (las tienes vectorizadas)**
- `logo-oscuro.png` — logo para fondo claro (menú superior)
- `logo-blanco.png` — logo blanco para fondo oscuro (pie de página)
- `sello-ambiental.png` — sello de compromiso ambiental

**Inicio (Home)**
- `home-hero.webp` — foto grande de portada (una casa terminada, horizontal)
- `via-estandarizadas.webp` — foto para la tarjeta "Casas estandarizadas"
- `via-personalizadas.webp` — foto para la tarjeta "Casas personalizadas"
- `cobertura-mapa.webp` — mapa o foto de la Región de Los Lagos

**Cada modelo** (reemplaza `MODELO` por: `chepu`, `terao`, `rilan`, `quenac`)
- `MODELO-fachada.webp` — foto de fachada (cuadrada)
- `MODELO-1.webp`, `MODELO-2.webp`, `MODELO-3.webp` — 3 fotos (verticales)
- `MODELO-plano.webp` — imagen del plano / planta amoblada

  Ejemplo Chepu: `chepu-fachada.webp`, `chepu-1.webp`, `chepu-2.webp`, `chepu-3.webp`, `chepu-plano.webp`

**Casas Personalizadas**
- `personalizadas-solucion.webp` — foto para la sección "Solución integral"

**Páginas internas (foto de portada de cada una)**
- `estandarizadas-hero.webp`
- `personalizadas-hero.webp`
- `obras-hero.webp`
- `nosotros-hero.webp`

**Obras (galería)**
- `obra-1.webp` hasta `obra-9.webp` — 9 fotos de obras terminadas
  (las 3 primeras también aparecen en el adelanto del inicio)

**Nosotros**
- `nosotros-1.webp` — foto de obra o equipo

**Contacto**
- `contacto-mapa.webp` — captura del mapa de la dirección (Ruta 5 Sur Km 32, Ancud)

> Si falta alguna imagen, el prototipo igual se ve bien: queda el recuadro de color con el
> nombre del archivo. Así puedes ir completándolas de a poco.

---

## 3. Publicar en GitHub Pages (para que el cliente lo vea)

1. Crea un repositorio nuevo en GitHub (público), por ejemplo `prototipo-forestal-chiloe`.
2. Sube **todo el contenido de esta carpeta** (que `index.html` quede en la raíz).
3. En el repo: **Settings → Pages**.
4. En "Build and deployment" → Source: **Deploy from a branch**.
5. Branch: **main** / carpeta **/(root)** → **Save**.
6. Espera 1–2 minutos. GitHub te da una URL tipo
   `https://TU-USUARIO.github.io/prototipo-forestal-chiloe/`
7. Esa URL se la envías a don Juan.

---

## 4. Notas

- Tipografías: **Sora** (títulos) + **Inter** (texto), cargadas desde Google Fonts.
  En producción se sirven self-host desde el child theme.
- Los botones de "Cotizar" y el formulario son visuales (el prototipo no envía datos).
- WhatsApp y enlaces a Instagram ya están configurados y funcionan.

Volantín Creativo · estudio creativo
