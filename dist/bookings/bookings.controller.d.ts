import { BookingsService } from './bookings.service';
import { type CreateBookingDto, type UpdateBookingDto, type QueryBookingsDto } from './schemas/booking.schema';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    findAll(query: QueryBookingsDto): {
        data: import("./bookings.data").Booking[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    findOne(id: number): import("./bookings.data").Booking;
    create(dto: CreateBookingDto): import("./bookings.data").Booking;
    update(id: number, dto: UpdateBookingDto): import("./bookings.data").Booking;
    remove(id: number): void;
}
