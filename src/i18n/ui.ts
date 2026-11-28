// Textos de interfaz por idioma. El español es el idioma principal.
// Para la versión en inglés: completar `en`, agregar 'en' a `locales` en astro.config.mjs
// y crear las páginas bajo src/pages/en/.

export const languages = { es: 'Español' } as const;
export const defaultLang = 'es';
export type Lang = keyof typeof ui;

export const ui = {
  es: {
    'nav.inicio': 'Inicio',
    'nav.repertorio': 'Repertorio',
    'nav.trayectoria': 'Trayectoria',
    'nav.cuerpo': 'Cuerpo de baile',
    'nav.videos': 'Videos',
    'nav.contacto': 'Contacto',
    'nav.cta': 'Programación',
    'nav.menu': 'Menú',
    'nav.cerrar': 'Cerrar menú',
    'nav.saltar': 'Saltar al contenido',
    'foto.credito': 'Foto',
    'video.reproducir': 'Reproducir',
    'video.verEnYoutube': 'Ver en YouTube',
    'preview.aviso': 'Vista previa: incluye borradores y espacios pendientes que no aparecen en el sitio público.',
    'preview.borrador': 'Borrador',
    'preview.pendiente': 'Pendiente',
    'pie.formacion': 'Selqet surge de Ignis Dance Studio, Hermosillo, Sonora.',
  },
} as const;

export function t(key: keyof (typeof ui)['es'], lang: Lang = defaultLang) {
  return ui[lang][key] ?? ui[defaultLang][key];
}
