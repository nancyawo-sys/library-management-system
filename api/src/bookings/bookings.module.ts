import { Module } from "@nestjs/common";
import {
  AdminBookingsController,
  BookingsController,
} from "./bookings.controller";
import { BookingsService } from "./bookings.service";
import { PrismaModule } from "../prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  controllers: [BookingsController, AdminBookingsController],
  providers: [BookingsService],
})
export class BookingsModule {}