import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import type { Note } from './note.js';
import type { CreateNoteDto } from './dto/create-note.dto.js';
import { NotesService } from './notes.service.js';

@Controller('notes')
export class NotesController {
  constructor(private readonly notes: NotesService) {}

  @Get()
  findAll(): Note[] {
    return this.notes.findAll();
  }

  @Post()
  @HttpCode(201)
  create(@Body() dto: CreateNoteDto): Note {
    return this.notes.create(dto);
  }
}
