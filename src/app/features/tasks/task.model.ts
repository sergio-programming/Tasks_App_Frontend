export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface TaskUser {
    _id: string;
    fullName: string;
}

export interface Task {
    _id: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    user: TaskUser;
    completedAt: string;
    daysToComplete: number;
    createdAt: string;
    updatedAt: string;
}

export interface TaskCreate {
    title: string;
    description: string;
    priority: TaskPriority;
}

export interface TaskUpdate {
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
}

export interface TaskResponse {
    message: string;
    task: Task;
}