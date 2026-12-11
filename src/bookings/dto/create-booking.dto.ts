import { BookingRoom } from '../bookings.data';

export class CreateBookingDto {
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}