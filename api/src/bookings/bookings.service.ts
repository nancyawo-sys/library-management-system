import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBookingDto } from "./dto/create-booking.dto";

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    if (dto.endTime <= dto.startTime) {
      throw new BadRequestException("endTime must be after startTime");
    }

    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });
    if (!space) throw new NotFoundException("Space not found");

    try {
      return await this.prisma.$transaction(
        async (tx) => {
          const conflict = await tx.booking.findFirst({
            where: {
              spaceId: dto.spaceId,
              status: "CONFIRMED",
              startTime: { lt: dto.endTime },
              endTime: { gt: dto.startTime },
            },
          });

          if (conflict) {
            throw new ConflictException(
              "This space is already booked for that time",
            );
          }

          return tx.booking.create({
            data: {
              userId,
              spaceId: dto.spaceId,
              startTime: dto.startTime,
              endTime: dto.endTime,
            },
          });
        },
        { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
      );
    } catch (e) {
      if (
        e instanceof Prisma.PrismaClientKnownRequestError &&
        e.code === "P2034"
      ) {
        throw new ConflictException(
          "This space is already booked for that time",
        );
      }
      throw e;
    }
  }

  findMine(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      orderBy: { startTime: "asc" },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { space: true },
      orderBy: { startTime: "asc" },
    });
  }
}