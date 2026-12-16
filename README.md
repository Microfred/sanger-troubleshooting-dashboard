# Dashboard de troubleshooting en secuenciación Sanger

Página independiente (HTML + JavaScript, sin servidor ni dependencias externas) con los casos de troubleshooting de secuenciación Sanger por electroforesis capilar (BigDye) descritos en la guía de Life Sequencing, resumidos en español.

## Contenido

- `index.html`: la página.
- `app.js`: lógica (filtros, mapa de calor, lista de casos, esquemas ilustrativos).
- `data/casos.json`, `data/buenas_practicas.json`, `data/oscilacion.json`: los datos en JSON, para reutilizarlos.
- `data/data.js`: los mismos datos empaquetados para que la página funcione también abierta con doble clic (`file://`). Si editas los JSON, vuelve a generar este archivo con los mismos datos.
- `lib/d3.min.js` (D3 v7, licencia ISC en `lib/d3-LICENSE.txt`): incluido para que funcione sin conexión.

## Publicarla con GitHub Pages

1. Copia esta carpeta a tu repositorio (por ejemplo, como `sanger-dashboard/`) y haz commit.
2. En el repositorio: Settings > Pages > Source: la rama y la carpeta que corresponda (si la carpeta no está en la raíz o en `/docs`, mueve su contenido a una de esas dos).
3. La página queda en `https://<usuario>.github.io/<repositorio>/` (o `.../sanger-dashboard/` si el sitio ya sirve la raíz).

## Notas sobre los datos

- Fuente: [Troubleshooting – Sequenciamento, Life Sequencing](https://lifesequencing.blogspot.com/p/troubleshooting-sequenciamento.html), de Ricardo Dalla Costa (Life Technologies / Thermo Fisher). El texto original está en portugués; aquí está resumido y traducido.
- El área de origen y el tipo de síntoma de cada caso son una clasificación propia para poder filtrar; no vienen de la página.
- Los esquemas de cada caso son dibujos generados por código para ilustrar el aspecto típico del problema. No son datos reales ni reproducen las imágenes de la página original, que son de su autor; cada caso enlaza a la página para ver los electroferogramas reales.
- La página original no da umbrales numéricos de calidad (salvo un tiempo de atemperado del polímero y algunas posiciones del electroferograma), y su tabla de cantidad de ADN molde es una imagen que no se incluye.
