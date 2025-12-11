import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AddTask } from './pages/add-task/add-task';

export const routes: Routes = [
    {path: '', component: Home, title: 'Home' },
    {path: 'add-task', component: AddTask, title: 'Add Task' },
];
