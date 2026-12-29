import { Module } from '@nestjs/common';
import { NotesModule } from './notes/notes.module.js';
import { ItemsModule } from './notes/items.module.js';

@Module({ imports: [NotesModule, ItemsModule] })
export class AppModule {}
