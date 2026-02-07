import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  description: z.string().optional().or(z.literal('')),
  price: z.number({ invalid_type_error: 'El precio debe ser un número' })
    .min(0, 'El precio no puede ser negativo'),
  stock: z.number({ invalid_type_error: 'El stock debe ser un número' })
    .min(0, 'El stock no puede ser negativo')
    .optional()
    .default(0),
  category: z.string().optional().or(z.literal('')),
});
