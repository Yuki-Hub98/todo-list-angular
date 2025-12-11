import { Component, inject } from '@angular/core';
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
}
