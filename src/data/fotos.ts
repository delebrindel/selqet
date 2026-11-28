import { fotografia } from '../config';

/**
 * Fotos por referencia "serie:archivo". Cada serie declara sus tamaños y su crédito.
 * Una serie sin crédito confirmado solo se muestra en la vista previa.
 *
 *  - ignis:9013            → sesión de estudio 2025 (public/fotos/ignis-2025)
 *  - funcion:008-grupal    → función de Septem, 20 de septiembre de 2025 (public/fotos/septem-funcion)
 *  - retrato:9013-nisse     → retratos del cuerpo de baile (public/fotos/retratos)
 *  - lulkanto:sel-58       → sesión en el set Lulkanto, foto de Rodolfo Lavariega (public/fotos/lulkanto)
 */
type Serie = { dir: string; widths: number[]; big?: Set<string>; credito: string };

const series: Record<string, Serie> = {
  ignis: { dir: '/fotos/ignis-2025', widths: [800, 1600], big: new Set(['9004', '9013', '9103', '8967', '8903']), credito: fotografia.cristobal },
  funcion: { dir: '/fotos/septem-funcion', widths: [800, 1440], credito: fotografia.cristobal },
  // Retratos recortados de la foto grupal 9013
  retrato: { dir: '/fotos/retratos', widths: [400, 600], credito: fotografia.cristobal },
  // Sesión en el set Lulkanto
  lulkanto: { dir: '/fotos/lulkanto', widths: [800, 1600], credito: fotografia.rodolfo },
};

export type Foto = { src: string; srcset: string; credito: string };

export function foto(ref: string): Foto {
  const [key, id] = ref.split(':');
  const s = series[key];
  if (!s) throw new Error(`Serie de fotos desconocida: ${ref}`);
  const widths = s.big?.has(id) ? [...s.widths, 2400] : s.widths;
  const largest = s.widths[s.widths.length - 1];
  return {
    src: `${s.dir}/${id}-${largest}.webp`,
    srcset: widths.map((w) => `${s.dir}/${id}-${w}.webp ${w}w`).join(', '),
    credito: s.credito,
  };
}
