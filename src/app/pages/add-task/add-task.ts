import { Component, inject } from '@angular/core';
import { Task } from '../../services/task';
import { Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-add-task',
  imports: [RouterLink],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask {
  private taskService = inject(Task);

  private router = inject(Router);

  tasks = this.taskService.taskList;

  saveTask(task: string) {
    if (task.trim().length === 0) return;
    
    this.taskService.newTask(task);
    this.router
  }
}
