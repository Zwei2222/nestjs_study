import { Controller, Get, Post, Body } from '@nestjs/common';
import { TodoService } from './todo.service';
import type { Todo } from './todo.service';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService){}

  @Get()
  findAll(): Todo[] {
    return this.todoService.findAll();
  }

  @Post()
  create(@Body() body: {title: string}): Todo {
    return this.todoService.create(body.title);
  }
}
