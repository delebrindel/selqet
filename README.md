# Selqet: sitio web

Portafolio escénico de Selqet, compañía de danza fusión de Hermosillo, Sonora. Astro 7, sitio estático.

## Comandos

```sh
npm install
npm run dev             # vista previa local en http://localhost:4321 (muestra borradores)
npm run build           # sitio público en dist/ (oculta borradores y pendientes)
npm run build:preview   # vista previa compilada en dist-preview/
```

## Vista previa y sitio público

El modo de vista previa (`npm run dev` o `npm run build:preview`, que lee `.env.preview`) muestra
borradores, espacios para fotos y videos, notas internas y el formulario sin conectar, con una franja
cobre arriba. El sitio público (`npm run build`) oculta todo eso: campos vacíos, créditos pendientes,
fichas en borrador y botones sin destino.

## Dónde se edita el contenido

| Archivo | Qué contiene |
| :--- | :--- |
| `src/config.ts` | Instagram, correo de programación, URL del formulario, canales de YouTube, video del inicio |
| `src/content/obras/*.yaml` | Obras del repertorio (Septem): textos, ficha, elenco, temporada, galería, video, dossier PDF |
| `src/content/personas/*.yaml` | Un registro por persona: nombre, roles por obra, semblanza, retrato |
| `src/content/trayectoria/*.yaml` | Funciones, festivales y colaboraciones (`estado: borrador` = solo vista previa) |
| `src/content/videos/*.yaml` | Videos por bloque (selqet, ignis, archivo); `validado: true` para publicarlos |
| `src/data/fotos.ts` | Series de fotos y su crédito fotográfico |
| `src/i18n/ui.ts` | Textos de interfaz; estructura lista para una versión en inglés |

### Para publicar datos pendientes

- **Elenco de Septem:** `elenco.revisado: true` en `septem.yaml` y `nombreRevisado: true` en cada persona.
- **Retratos:** quitar `retratoPorConfirmar: true` cuando el retrato esté confirmado.
- **Formulario:** poner la URL en `contacto.formEndpoint` (Formspree, Web3Forms o similar) y, si se quiere, `contacto.email`.
- **Dossier:** poner la ruta del PDF en `dossierPdf` (por ejemplo `/dossier/septem.pdf` dentro de `public/`).
- **Videos:** `validado: true` en el YAML del video; `videoId` en la obra; `videoInicio` en `config.ts`.
- **Canal de Selqet:** `canales.selqet.confirmado: true` en `config.ts`.

## Fotos

Optimizadas en WebP dentro de `public/fotos/`:
- `ignis-2025/`: sesión de estudio 2025 (Cristóbal Israel Torres Melgoza)
- `septem-funcion/`: función de Septem, 20 de septiembre de 2025 (Cristóbal Israel Torres Melgoza)
- `lulkanto/`: sesión en el set Lulkanto (Rodolfo Lavariega)
- `retratos/`: retratos recortados de la foto grupal 9013 (Cristóbal Israel Torres Melgoza)

Se usan con referencias `serie:archivo`, por ejemplo `funcion:008-grupal` o `ignis:9013`.
