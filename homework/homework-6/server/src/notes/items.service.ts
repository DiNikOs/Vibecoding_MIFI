import { BadRequestException, Injectable } from '@nestjs/common';
import { Note } from './note.js';
import { CreateItemDto } from './dto/create-item.dto.js';

@Injectable()
export class ItemsService {
  private readonly items: Note[] = [];
  private nextId = 1;

  findAll(): Note[] {
    return this.items;
  }

  create(dto: CreateItemDto): Note {
    const title = typeof dto?.title === 'string' ? dto.title.trim() : '';
    if (title === '') {
      throw new BadRequestException('Поле title обязательно и не может быть пустым');
    }

    const item: Note = {
      id: this.nextId++,
      title,
      category: dto.category ?? '',
    };
    this.items.push(item);
    return item;
  }
}
