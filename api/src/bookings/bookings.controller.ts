import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { RolesGuard } from "../auth/roles.guard";
import { Roles } from "../auth/roles.decorator";
import { BookingsService } from "./bookings.service";
import { CreateBookingDto } from "./dto/create-booking.dto";

// Routes for patrons
@Controller("bookings")
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private service: BookingsService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateBookingDto) {
    return this.service.create(req.user.userId, dto);
  }

  @Get("mine")
  findMine(@Req() req: any) {
    return this.service.findMine(req.user.userId);
  }
}

// Routes for librarians only
@Controller("admin/bookings")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("LIBRARIAN")
export class AdminBookingsController {
  constructor(private service: BookingsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }
}