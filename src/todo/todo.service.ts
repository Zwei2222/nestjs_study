import { Injectable } from '@nestjs/common';

export interface Todo {
  id: number;
  title: string;
  isCompleted: boolean;
}


@Injectable()
export class TodoService {
  private todos: Todo[] = [
    {id:1, title: 'Learn NestJS basic.', isCompleted: false},
    {id:2, title: 'Try nestjs on Termux', isCompleted: true}
  ];

  findAll(): Todo[] {
    return this.todos;
  }
  
  create(title:string): Todo {
   const newTodo: Todo = {
     id: Date.now(),
     title,
     isCompleted:false,
   };

   this.todos.push(newTodo);
   return newTodo;
  }
}
