import { Routes } from "@angular/router";

import { TasksList } from "./tasks-list/tasks-list";
import { TaskForm } from "./task-form/task-form";

export const TaskRoutes: Routes = [
    {
        path: '',
        children: [
            { path: '', component: TasksList, title: 'Lista de Tareas' },
            { path: 'crear', component: TaskForm, title: 'Crear Tarea' },
            { path: 'editar/:id', component: TaskForm, title: 'Editar Tarea' },
        ]
    }
]