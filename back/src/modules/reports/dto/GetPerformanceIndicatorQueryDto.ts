import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

const thirtyDaysAgo = () => {
  const date = new Date();
  date.setDate(date.getDate() - 30);
  return date;
};

export const performanceIndicatorQuerySchema = z.object({
  startDate: z.coerce.date().default(thirtyDaysAgo), // default 30 dias atrás
  endDate: z.coerce.date().default(() => new Date()), // default hoje
  typeMaintenance: z.string().transform(
    (val) => val.split(',').map((id) => Number(id.trim()))
  ).pipe(z.number().array()).default([]) // array de números inteiros
});

export class PerformanceIndicatorQueryDto extends createZodDto(
  performanceIndicatorQuerySchema,
) {}