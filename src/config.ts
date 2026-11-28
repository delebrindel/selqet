// Configuración general del sitio. Todo lo que está vacío se oculta en el sitio público.

/**
 * Vista previa: muestra borradores, espacios para fotos y datos pendientes.
 * - `npm run dev` siempre está en vista previa.
 * - `npm run build:preview` genera la vista previa; `npm run build` genera el sitio público.
 */
export const PREVIEW = import.meta.env.DEV || import.meta.env.PUBLIC_PREVIEW === 'true';

export const config = {
  siteName: 'Selqet',
  siteUrl: 'https://selqet.com',
  locale: 'es_MX',

  contacto: {
    instagram: 'https://www.instagram.com/selqetproject/',
    // Correo de programación. Vacío = no se muestra.
    email: '',
    // URL que recibe el formulario (Formspree, Web3Forms, función propia...). Vacío = el formulario
    // solo aparece en la vista previa y simula el envío.
    formEndpoint: '',
  },

  canales: {
    // Canal de Selqet: configurable hasta confirmar cuál es el oficial.
    selqet: { url: 'https://www.youtube.com/@selqetproject', confirmado: false },
    ignis: { url: 'https://www.youtube.com/@IgnisDanceStudio', confirmado: true },
  },

  // Foto principal del inicio. Si su serie no tiene crédito confirmado, el sitio público usa `heroRespaldo`.
  hero: { ref: 'lulkanto:sel-58', alt: 'Nisse, Norma, Martín e Inna en pose grupal con faldas naranjas abiertas detrás' },
  heroRespaldo: { ref: 'ignis:9013', alt: 'Nisse, Norma, Martín e Inna en pose grupal frente a un telón negro' },

  // Video destacado de la sección "Selqet en escena" del inicio (ID de YouTube validado). id vacío = foto.
  videoInicio: { id: 'mC6Oxjcp2xk', titulo: 'Con Saurom: Fuego (Arena CDMX)', detalle: '2023, publicado por Saurom' },
};

export const fotografia = {
  cristobal: 'Cristóbal Israel Torres Melgoza',
  rodolfo: 'Rodolfo Lavariega',
};
