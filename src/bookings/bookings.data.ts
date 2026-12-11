export type BookingRoom = 'R301' | 'R302' | 'R401' | 'R402';

export type Booking = {
  id: number;
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'Somchai Prasert', date: '2026-12-09', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'Suda Wattana', date: '2026-12-09', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'Anan Sukjai', date: '2026-12-10', startHour: 10, hours: 2 },
  { id: 4, room: 'R402', bookedBy: 'Nida Jaidee', date: '2026-12-10', startHour: 14, hours: 1 },
  { id: 5, room: 'R301', bookedBy: 'Korn Thongdee', date: '2026-12-11', startHour: 8, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'Ploy Charoen', date: '2026-12-11', startHour: 15, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'Tawan Rungruang', date: '2026-12-12', startHour: 11, hours: 4 },
  { id: 8, room: 'R402', bookedBy: 'Mintra Phromma', date: '2026-12-12', startHour: 16, hours: 2 },
  { id: 9, room: 'R301', bookedBy: 'Pongsakorn Boon', date: '2026-12-13', startHour: 9, hours: 3 },
  { id: 10, room: 'R302', bookedBy: 'Waranya Kaew', date: '2026-12-13', startHour: 13, hours: 2 },
];