import { getCollection, getEntry } from 'astro:content';
import { PREVIEW } from '../config';

const visible = (e: { data: { estado?: string } }) => PREVIEW || e.data.estado !== 'borrador';

export async function obras() {
  return (await getCollection('obras', visible)).sort((a, b) => a.data.orden - b.data.orden);
}

export async function obraDestacada() {
  const lista = await obras();
  return lista.find((o) => o.data.destacada) ?? lista[0];
}

/** Elenco de una obra. En público solo aparece si la obra marca el elenco como revisado. */
export async function elenco(obraId: string) {
  const obra = await getEntry('obras', obraId);
  if (!obra) return [];
  if (!PREVIEW && !obra.data.elenco.revisado) return [];
  const personas = await Promise.all(obra.data.elenco.personas.map((id) => getEntry('personas', id)));
  return personas.filter((p): p is NonNullable<typeof p> => Boolean(p)).filter((p) => PREVIEW || p.data.nombreRevisado);
}

export async function trayectoria() {
  const items = await getCollection('trayectoria', visible);
  // Por año, de lo más reciente a lo más antiguo; sin año al final
  return items.sort((a, b) => (b.data.anio ?? 0) - (a.data.anio ?? 0) || (b.data.mes ?? 0) - (a.data.mes ?? 0));
}

export async function videos(bloque: 'selqet' | 'ignis' | 'archivo') {
  return (await getCollection('videos', (v) => v.data.bloque === bloque && (PREVIEW || v.data.validado)))
    .sort((a, b) => a.data.orden - b.data.orden);
}

/** Cuerpo de baile activo de Selqet. */
export async function compania() {
  return (await getCollection('personas', (p) => p.data.compania && (PREVIEW || p.data.nombreRevisado)))
    .sort((a, b) => a.data.orden - b.data.orden);
}
