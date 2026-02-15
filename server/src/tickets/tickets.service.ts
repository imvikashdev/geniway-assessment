import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import {
  CreateTicketDto,
  TicketStatus,
  UpdateTicketStatusDto,
} from './tickets.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TicketsService {
  constructor(private prisma: PrismaService) {}

  async create(createTicketDto: CreateTicketDto) {
    return this.prisma.ticket.create({
      data: {
        customerName: createTicketDto.customerName,
        customerEmail: createTicketDto.customerEmail,
        subject: createTicketDto.subject,
        description: createTicketDto.description,
        priority: createTicketDto.priority,
        status: TicketStatus.OPEN,
      },
    });
  }

  async findAll() {
    return this.prisma.ticket.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async updateStatus(id: string, updateTicketStatusDto: UpdateTicketStatusDto) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id },
    });

    if (!ticket) {
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }

    const currentStatus = ticket.status as TicketStatus;
    const newStatus = updateTicketStatusDto.status;

    this.validateStateTransition(currentStatus, newStatus);

    return this.prisma.ticket.update({
      where: { id },
      data: {
        status: newStatus,
      },
    });
  }

  private validateStateTransition(current: TicketStatus, next: TicketStatus) {
    if (current === next) return;
    if (current === TicketStatus.OPEN && next === TicketStatus.RESOLVED) {
      throw new BadRequestException(
        'Ticket must be In Progress before being Resolved',
      );
    }
  }
}
