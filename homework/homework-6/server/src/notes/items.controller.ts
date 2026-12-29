import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import type { Note } from './note.js';
import type { CreateItemDto } from './dto/create-item.dto.js';
import { ItemsService } from './items.service.js';

@Controller('items')
export class ItemsController {
  constructor(private readonly items: ItemsService) {}

  @Get()
  findAll(): Note[] {
    return this.items.findAll();
  }

  @Post()
  @HttpCode(201)
  create(@Body() dto: CreateItemDto): Note {
    return this.items.create(dto);
  }
}
