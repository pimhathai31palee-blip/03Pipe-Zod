import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BooksModule } from './books/books.module';
import { EquipmentsModule } from './equipments/equipments.module';
import { MenusModule } from './menus/menus.module';
import { BookingsModule } from './bookings/bookings.module';

@Module({
  imports: [BooksModule, EquipmentsModule, MenusModule, BookingsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
