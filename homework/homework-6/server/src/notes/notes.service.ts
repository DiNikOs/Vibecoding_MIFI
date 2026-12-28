import { BadRequestException, Injectable } from '@nestjs/common';
import { Note } from './note.js';
import { CreateNoteDto } from './dto/create-note.dto.js';

@Injectable()
export class NotesService {
  private readonly notes: Note[] = [];
  private nextId = 1;

  findAll(): Note[] {
    return this.notes;
  }

  create(dto: CreateNoteDto): Note {
    const title = typeof dto?.title === 'string' ? dto.title.trim() : '';
    if (title === '') {
      throw new BadRequestException('Поле title обязательно и не может быть пустым');
    }

    const note: Note = {
      id: this.nextId++,
      title,
      category: dto.category ?? '',
    };
    this.notes.push(note);
    return note;
  }
}
