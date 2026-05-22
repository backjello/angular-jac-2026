import { Routes } from '@angular/router';
import { TasksList } from './tasks-list/tasks-list';
import { User } from './user/user';

export const routes: Routes = [
    {
        path: 'user',
        component: User
    },
    {
        path: 'tasks',
        component: TasksList
    }
];
