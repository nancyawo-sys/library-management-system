import { Module } from "@nestjs/common";
import {
  AdminBorrowRequestsController,
  BorrowRequestsController,
} from "./borrow-requests.controller";
import { BorrowRequestsService } from "./borrow-requests.service";
import { PrismaModule } from "../prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  controllers: [BorrowRequestsController, AdminBorrowRequestsController],
  providers: [BorrowRequestsService],
})
export class BorrowRequestsModule {}