import { z } from 'zod';

export const MenuCategorySchema = z.enum([
  'rice',
  'noodle',
  'drink',
  'dessert',
]);

const MenuBaseSchema = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่อเมนู').max(120),
  shop: z.string().trim().min(1, 'ต้องระบุชื่อร้าน').max(60),
  category: MenuCategorySchema,
  price: z.number().int().min(10).max(500),
  spicyLevel: z.number().int().min(0).max(5),
});

export const CreateMenuSchema = MenuBaseSchema.refine(
  (data) =>
    !['drink', 'dessert'].includes(data.category) || data.spicyLevel === 0,
  {
    path: ['spicyLevel'],
    message:
      "หาก category เป็น 'drink' หรือ 'dessert' ค่า spicyLevel ต้องเป็น 0 เท่านั้น",
  },
);

export const UpdateMenuSchema = MenuBaseSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) =>
      (data.category === 'drink' || data.category === 'dessert') &&
      data.spicyLevel !== undefined
        ? data.spicyLevel === 0
        : true,
    {
      path: ['spicyLevel'],
      message:
        "หาก category เป็น 'drink' หรือ 'dessert' ค่า spicyLevel ต้องเป็น 0 เท่านั้น",
    },
  );

export const QueryMenusSchema = z.object({
  category: MenuCategorySchema.optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;