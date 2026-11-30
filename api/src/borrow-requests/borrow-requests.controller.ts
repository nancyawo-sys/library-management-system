import {
  Body,
  Controller,
  Get,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from "@nestjs/common";
import { BorrowStatus } from "@prisma/client";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { RolesGuard } from "../auth/roles.guard";
import { Roles } from "../auth/roles.decorator";
import { BorrowRequestsService } from "./borrow-requests.service";
import { CreateBorrowRequestDto } from "./dto/create-borrow-request.dto";
import { UpdateBorrowRequestDto } from "./dto/update-borrow-request.dto";

// Routes for patrons (any logged-in user)
@Controller("borrow-requests")
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
  constructor(private service: BorrowRequestsService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateBorrowRequestDto) {
    return this.service.create(req.user.userId, dto);
  }

  @Get("mine")
  findMine(@Req() req: any) {
    return this.service.findMine(req.user.userId);
  }
}

// Routes for librarians only
@Controller("admin/borrow-requests")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("LIBRARIAN")
export class AdminBorrowRequestsController {
  constructor(private service: BorrowRequestsService) {}

  @Get()
  findAll(
    @Query("status", new ParseEnumPipe(BorrowStatus, { optional: true }))
    status?: BorrowStatus,
  ) {
    return this.service.findAll(status);
  }

  @Patch(":id")
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowRequestDto,
  ) {
    return this.service.updateStatus(id, dto.status);
  }
}