import { BookingRoom } from '../bookings.data';
export declare class CreateBookingDto {
    room: BookingRoom;
    bookedBy: string;
    date: string;
    startHour: number;
    hours: number;
}
