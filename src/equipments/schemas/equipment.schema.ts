import { z } from 'zod';

export const EquipmentTypeSchema = z.enum([
  'camera',
  'laptop',
  'sensor',
  'projector',
]);

export const EquipmentStatusSchema = z.enum([
  'available',
  'borrowed',
  'repair',
]);

const EquipmentBaseSchema = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่ออุปกรณ์').max(120),
  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema.default('available'),
  pricePerDay: z.number().int().min(0).max(5000),
  year: z.number().int().min(2550).max(2569),
});

export const CreateEquipmentSchema = EquipmentBaseSchema.refine(
  (data) => data.status !== 'repair' || data.pricePerDay === 0,
  {
    path: ['pricePerDay'],
    message: 'หาก status เป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
  },
);

export const UpdateEquipmentSchema = EquipmentBaseSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) =>
      data.status === 'repair' && data.pricePerDay !== undefined
        ? data.pricePerDay === 0
        : true,
    {
      path: ['pricePerDay'],
      message: 'หาก status เป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
    },
  );

export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;