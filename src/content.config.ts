import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Estado editorial: lo que está en "borrador" solo aparece en la vista previa.
const estado = z.enum(['publicado', 'borrador']).default('publicado');

const fotoConAlt = z.object({ ref: z.string(), alt: z.string() });
const fuente = z.object({ titulo: z.string(), url: z.string().url() });

const obras = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/obras' }),
  schema: z.object({
    estado,
    orden: z.number().default(0),
    titulo: z.string(),
    bajada: z.string(),
    destacada: z.boolean().default(false),
    resumenInicio: z.string(),
    descripcionCorta: z.string(),
    sinopsis: z.string(),
    proceso: z.string(),
    estados: z.array(z.string()).default([]),
    fichaBreve: z.object({ genero: z.string(), duracion: z.string(), publico: z.string() }),
    ficha: z.array(z.object({ etiqueta: z.string(), valor: z.string() })),
    elenco: z.object({ titulo: z.string(), personas: z.array(z.string()), revisado: z.boolean().default(false) }),
    temporadas: z.array(z.object({ anio: z.number(), texto: z.string(), fuentes: z.array(fuente).default([]) })).default([]),
    portada: fotoConAlt,
    // Foto de la obra en el inicio (si falta, se usa la portada)
    portadaInicio: fotoConAlt.optional(),
    galeria: z.array(fotoConAlt).default([]),
    videoId: z.string().optional(),
    dossierPdf: z.string().optional(),
    notasBorrador: z.array(z.string()).default([]),
    seo: z.object({ title: z.string(), description: z.string() }),
  }),
});

const personas = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/personas' }),
  schema: z.object({
    nombre: z.string(),
    nombreArtistico: z.string().optional(),
    // false hasta que la persona apruebe cómo aparece su nombre en público
    nombreRevisado: z.boolean().default(false),
    orden: z.number().default(99),
    // Integrante del cuerpo de baile activo de Selqet
    compania: z.boolean().default(false),
    rolCompania: z.string().optional(),
    participaciones: z.array(z.object({ obra: z.string(), rol: z.string() })),
    semblanza: z.string().optional(),
    retrato: fotoConAlt.optional(),
    retratoPorConfirmar: z.boolean().default(false),
  }),
});

const trayectoria = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/trayectoria' }),
  schema: z.object({
    estado,
    anio: z.number().optional(),
    // Mes (1-12) para ordenar dentro del mismo año
    mes: z.number().min(1).max(12).optional(),
    fecha: z.string().optional(),
    titulo: z.string(),
    tipo: z.enum(['temporada', 'festival', 'encuentro', 'colaboración']),
    antecedente: z.boolean().default(false),
    lugar: z.string().optional(),
    texto: z.string(),
    creditoOriginal: z.string().optional(),
    obra: z.string().optional(),
    material: z.array(z.object({ titulo: z.string(), url: z.string().url(), autor: z.string().optional() })).default([]),
    notasBorrador: z.array(z.string()).default([]),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/videos' }),
  schema: z.object({
    titulo: z.string(),
    youtubeId: z.string(),
    bloque: z.enum(['selqet', 'ignis', 'archivo']),
    anio: z.number().optional(),
    autor: z.string().optional(),
    // validado: el equipo confirmó que el video se puede mostrar en el sitio
    validado: z.boolean().default(false),
    // embebible: YouTube permite reproducirlo dentro del sitio
    embebible: z.boolean().default(true),
    orden: z.number().default(0),
  }),
});

export const collections = { obras, personas, trayectoria, videos };
