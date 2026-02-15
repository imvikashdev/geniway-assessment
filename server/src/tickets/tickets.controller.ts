import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { CreateTicketDto, UpdateTicketStatusDto } from './tickets.dto.js';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  create(@Body() createTicketDto: CreateTicketDto) {
    return this.ticketsService.create(createTicketDto);
  }

  @Get()
  findAll() {
    return this.ticketsService.findAll();
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() updateTicketStatusDto: UpdateTicketStatusDto,
  ) {
    return this.ticketsService.updateStatus(id, updateTicketStatusDto);
  }
}
