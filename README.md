# UniversalArt — Museo 3D

Museo virtual interactivo construido con HTML, CSS, JavaScript y Three.js.

## Cómo usar
1. Descomprime `UniversalArt.zip`.
2. Sube el contenido de esta carpeta a un repositorio de GitHub.
3. En GitHub entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
5. Guarda. GitHub Pages publicará la aplicación.

No requiere instalación, backend ni claves de API. Three.js se carga desde jsDelivr CDN, por lo que el navegador necesita conexión a Internet.

## Controles
- **W, A, S, D** o flechas: desplazarse.
- **Ratón:** mirar alrededor en 360° (haz clic en “Comenzar recorrido” para activar el control).
- **Clic en una pintura:** abrir su ficha con autor y descripción.
- **Móvil:** joystick virtual para caminar y arrastrar la pantalla para mirar.
- Botón ⛶: pantalla completa.

## Contenido
Incluye diez obras célebres. Las imágenes se solicitan desde Wikimedia Commons y pueden tardar unos segundos en cargar según la conexión. Si una imagen no carga, el marco permanece visible.

## Estructura
- `index.html`: estructura de la aplicación.
- `style.css`: diseño y adaptación a móviles.
- `app.js`: escena 3D, movimiento, controles y obras.
