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

  editTask(index: number, updatedTask: string) {
    this.tasks.update( currentTasks => {
      const tasksCopy = [...currentTasks];
      tasksCopy[index] = updatedTask;
      return tasksCopy;
    } );
  }

  removeTask(index: number) {
    this.tasks.update( currentTasks => {
      const tasksCopy = [...currentTasks];  
      tasksCopy.splice(index, 1);
      return tasksCopy;
    } );
  }

  getTasks() {
    return this.tasks();
  }
}
