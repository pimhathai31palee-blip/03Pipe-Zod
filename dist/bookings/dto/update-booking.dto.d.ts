import { BookingRoom } from '../bookings.data';
export declare class UpdateBookingDto {
    room?: BookingRoom;
    bookedBy?: string;
    date?: string;
    startHour?: number;
    hours?: number;
}
