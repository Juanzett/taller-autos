import { defineCollection, z } from 'astro:content';

const guias = defineCollection({
  type: 'content',
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    categoria: z.string(),
    nivel: z.enum(['Inicial', 'Intermedio', 'Avanzado']),
    tiempoLectura: z.string(),
    acento: z.enum(['cyan', 'magenta', 'amber']).default('cyan'),
    fuentes: z.array(z.string().url()).min(1),
    verificado: z.boolean().default(false),
  }),
});

const conceptos = defineCollection({
  type: 'content',
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    etiqueta: z.string(),
    acento: z.enum(['cyan', 'magenta', 'amber']).default('amber'),
    fuentes: z.array(z.string().url()).min(1),
    verificado: z.boolean().default(false),
  }),
});

export const collections = { guias, conceptos };
