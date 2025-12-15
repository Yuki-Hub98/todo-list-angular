import { Component, inject, signal } from '@angular/core';
import { Task } from '../../services/task';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private taskService = inject(Task);

  tasks = this.taskService.taskList;

  editingIndex = signal<number | null>(null);
  editedTask = signal('');

  startEdit(index: number) {
    this.editingIndex.set(index);
    this.editedTask.set(this.tasks()[index]);
  }

  saveEdit(index: number) {
    this.taskService.editTask(index, this.editedTask());
    this.cancelEdit();
  }

  cancelEdit() {
    this.editingIndex.set(null);
    this.editedTask.set('');
  }

  removeTask(index: number) {
    this.taskService.removeTask(index);
  }
}
