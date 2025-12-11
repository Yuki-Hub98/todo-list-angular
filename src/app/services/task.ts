import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Task {
  private tasks = signal<string[]>(['Tarefa 1', 'Tarefa 2', 'Tarefa 3']);

  readonly taskList = this.tasks.asReadonly();

  newTask(task: string) {
     this.tasks.update( currentTasks => [...currentTasks, task]);
  }

  getTasks() {
    return this.tasks();
  }
}
