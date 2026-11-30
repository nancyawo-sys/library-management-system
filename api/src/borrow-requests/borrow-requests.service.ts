import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { BorrowStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBorrowRequestDto } from "./dto/create-borrow-request.dto";
import { calculateFine } from "./fine-calculator";

const LOAN_DAYS = 14;

// Which status changes are allowed
const TRANSITIONS: Record<BorrowStatus, BorrowStatus[]> = {
  REQUESTED: ["APPROVED", "CANCELLED"],
  APPROVED: ["BORROWED", "CANCELLED"],
  BORROWED: ["RETURNED", "OVERDUE"],
  OVERDUE: ["RETURNED"],
  RETURNED: [],
  CANCELLED: [],
};

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });
    if (!book) throw new NotFoundException("Book not found");

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }

  findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      orderBy: { requestDate: "desc" },
    });
  }

  findAll(status?: BorrowStatus) {
    return this.prisma.borrowRequest.findMany({
      where: status ? { status } : undefined,
      orderBy: { requestDate: "desc" },
    });
  }

  async updateStatus(id: number, newStatus: BorrowStatus) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });
    if (!request) throw new NotFoundException("Borrow request not found");

    if (!TRANSITIONS[request.status].includes(newStatus)) {
      throw new BadRequestException(
        `Cannot change status from ${request.status} to ${newStatus}`,
      );
    }

    const now = new Date();
    const data: {
      status: BorrowStatus;
      dueDate?: Date;
      returnDate?: Date;
      fineAmount?: number;
    } = { status: newStatus };

    if (newStatus === "BORROWED") {
      data.dueDate = new Date(now.getTime() + LOAN_DAYS * 24 * 60 * 60 * 1000);
    }

    if (newStatus === "RETURNED") {
      data.returnDate = now;
      data.fineAmount = request.dueDate
        ? calculateFine(request.dueDate, now)
        : 0;
    }

    return this.prisma.borrowRequest.update({ where: { id }, data });
  }
}