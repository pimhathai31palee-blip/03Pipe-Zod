import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { BookingsService } from './bookings.service';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    findAll(room?: string, date?: string, page?: string, limit?: string): {
        data: import("./bookings.data").Booking[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): {
        data: import("./bookings.data").Booking[];
    };
    findOne(id: number): import("./bookings.data").Booking;
    create(dto: CreateBookingDto): import("./bookings.data").Booking;
    update(id: number, dto: UpdateBookingDto): import("./bookings.data").Booking;
    remove(id: number): void;
}
