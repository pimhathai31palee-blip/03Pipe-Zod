import { z } from 'zod';

export const BookingRoomSchema = z.enum(['R301', 'R302', 'R401', 'R402']);

export const CalendarDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'วันที่ต้องอยู่ในรูปแบบ YYYY-MM-DD')
  .refine((value) => {
    const [y, m, d] = value.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return (
      dt.getUTCFullYear() === y &&
      dt.getUTCMonth() === m - 1 &&
      dt.getUTCDate() === d
    );
  }, 'ไม่มีวันที่นี้อยู่จริงในปฏิทิน');

const BookingBaseSchema = z.object({
  room: BookingRoomSchema,
  bookedBy: z.string().trim().min(1, 'ต้องระบุชื่อผู้จอง').max(80),
  date: CalendarDateSchema,
  startHour: z.number().int().min(8).max(18),
  hours: z.number().int().min(1).max(4),
});

export const CreateBookingSchema = BookingBaseSchema.refine(
  (data) => data.startHour + data.hours <= 20,
  {
    path: ['hours'],
    message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
  },
);

export const UpdateBookingSchema = BookingBaseSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) =>
      data.startHour !== undefined && data.hours !== undefined
        ? data.startHour + data.hours <= 20
        : true,
    {
      path: ['hours'],
      message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
    },
  );

export const QueryBookingsSchema = z.object({
  room: BookingRoomSchema.optional(),
  date: CalendarDateSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;