# Dashboard de troubleshooting en secuenciación Sanger

Página independiente (HTML + JavaScript, sin servidor ni dependencias externas) con los casos de troubleshooting de secuenciación Sanger por electroforesis capilar (BigDye) descritos en la guía de Life Sequencing, resumidos en español.

## Contenido

- `index.html`: la página.
- `app.js`: lógica (flujo de trabajo, conceptos, filtros, mapa de calor, lista de casos, esquemas ilustrativos).
- `data/casos.json`, `data/buenas_practicas.json`, `data/oscilacion.json`, `data/fundamento.json`, `data/conceptos.json`: los datos en JSON, para reutilizarlos.
- `data/data.js`: los mismos datos empaquetados para que la página funcione también abierta con doble clic (`file://`). Si editas los JSON, vuelve a generar este archivo con los mismos datos.
- `lib/d3.min.js` (D3 v7, licencia ISC en `lib/d3-LICENSE.txt`): incluido para que funcione sin conexión.

## Publicarla con GitHub Pages

1. Copia esta carpeta a tu repositorio (por ejemplo, como `sanger-dashboard/`) y haz commit.
2. En el repositorio: Settings > Pages > Source: la rama y la carpeta que corresponda (si la carpeta no está en la raíz o en `/docs`, mueve su contenido a una de esas dos).
3. La página queda en `https://<usuario>.github.io/<repositorio>/` (o `.../sanger-dashboard/` si el sitio ya sirve la raíz).

## Notas sobre los datos

- **Fundamento y conceptos clave** (`fundamento.json`, `conceptos.json`): no vienen de la guía de Life Sequencing. Están resumidos de las fuentes que enlaza cada tarjeta: Sanger, Nicklen y Coulson (PNAS 1977, doi 10.1073/pnas.74.12.5463), Thermo Fisher, Sigma-Aldrich, Massey Genome Service, MSU RTSF, Genewiz y Wikipedia. El vínculo entre cada etapa y un área de casos es propio.
- Los conteos de casos son el número de casos que documenta la guía, no una frecuencia de ocurrencia en el laboratorio.
- Fuente: [Troubleshooting – Sequenciamento, Life Sequencing](https://lifesequencing.blogspot.com/p/troubleshooting-sequenciamento.html), de Ricardo Dalla Costa (Life Technologies / Thermo Fisher). El texto original está en portugués; aquí está resumido y traducido.
- El área de origen y el tipo de síntoma de cada caso son una clasificación propia para poder filtrar; no vienen de la página.
- Los esquemas de cada caso son dibujos generados por código para ilustrar el aspecto típico del problema. No son datos reales ni reproducen las imágenes de la página original, que son de su autor; cada caso enlaza a la página para ver los electroferogramas reales.
- La página original no da umbrales numéricos de calidad (salvo un tiempo de atemperado del polímero y algunas posiciones del electroferograma), y su tabla de cantidad de ADN molde es una imagen que no se incluye.

## Licencia y cita

- El código (`index.html`, `app.js`) se distribuye con licencia MIT (archivo `LICENSE`). D3 conserva su propia licencia ISC (`lib/d3-LICENSE.txt`).
- La licencia no se extiende a la guía original de Life Sequencing, de la que provienen los casos: sus textos e imágenes pertenecen a su autor. Para las fuentes del fundamento, ver los enlaces de cada tarjeta.
- Para citar este repositorio, GitHub muestra el botón «Cite this repository» a partir de `CITATION.cff`.

## Autor

Dashboard creado y mantenido por **Dr. en C. Juan Alfredo Hernández García**.
Laboratorio de Biología Molecular de Bacterias y Levaduras, Departamento de Microbiología, Escuela Nacional de Ciencias Biológicas (ENCB), Instituto Politécnico Nacional (IPN).
Correo institucional: jahernandezga@ipn.mx
ORCID: [0000-0001-7094-7900](https://orcid.org/0000-0001-7094-7900)
GitHub: [@Microfred](https://github.com/Microfred)
Google Scholar: [perfil](https://scholar.google.com/citations?user=y2C9ufEAAAAJ&hl=es)
ResearchGate: [perfil](https://www.researchgate.net/profile/Juan-Alfredo-Garcia)

El contenido de los casos de troubleshooting proviene de la guía de Ricardo Dalla Costa (Life Technologies / Thermo Fisher), resumida y traducida; el autor de este repositorio es responsable de la clasificación, los esquemas y el fundamento añadido.
