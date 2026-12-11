import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { BookingRoom } from './bookings.data';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { BookingsService } from './bookings.service';

const MAX_LIMIT = 50;
const ALLOWED_ROOMS: BookingRoom[] = ['R301', 'R302', 'R401', 'R402'];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }

    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > MAX_LIMIT
    ) {
      throw new BadRequestException(
        `limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`,
      );
    }

    if (room !== undefined && !ALLOWED_ROOMS.includes(room as BookingRoom)) {
      throw new BadRequestException(
        `room ต้องเป็นหนึ่งใน: ${ALLOWED_ROOMS.join(', ')}`,
      );
    }

    if (date !== undefined && !DATE_REGEX.test(date)) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
    }

    return this.bookingsService.findAll(
      room as BookingRoom | undefined,
      date,
      pageNumber,
      limitNumber,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุพารามิเตอร์ q ใน Query String');
    }
    return { data: this.bookingsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    if (!Number.isInteger(dto.startHour) || dto.startHour < 8 || dto.startHour > 18) {
      throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18');
    }
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookingDto,
  ) {
    if (
      dto.startHour !== undefined &&
      (!Number.isInteger(dto.startHour) || dto.startHour < 8 || dto.startHour > 18)
    ) {
      throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18');
    }
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}