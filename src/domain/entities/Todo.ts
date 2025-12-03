export interface Todo {
    id: string;
    title: string;
    description?: string;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateTodoDTO {
    title: string;
    description?: string;
    completed?: boolean;
}

export interface UpdateTodoDTO{
    title?: string;
    description?: string;
    completed?: boolean;
}

export type TodoFilter = 'all' | 'active' | 'completed';

// Classe TodoEntity 
export class TodoEntity {
    private todo: Todo;

    constructor(todo: Todo) {
        this.todo = todo;
    }

    // Vérifie si le todo est valide
    static isValid(data: CreateTodoDTO) : { valid: boolean; error?: string } {
        if (!data.title || data.title.trim() === '') {
            return { valid: false, error: 'Title is required' };
        }

        if (data.title.length < 3) {
            return { valid: false, error: 'Title must be at least 3 characters' };
        }

        if (data.title.length > 100) {
            return { valid: false, error: 'Title must not exceed 100 characters' };
        }

        if ( data.description && data.description.length > 500) {
            return { valid: false, error: 'Description must not exceed 100 characters' };
        }

        return { valid: true };
    }

    // Retourne la todo
    getTodo(): Todo {
        return { ...this.todo };
    }

    // Vérifie si la todo est complétée
    isCompleted(): boolean {
        return this.todo.completed;
    }

    // Retourner un resumé de todo
    getSummary(): string {
        const status = this.todo.completed ? 'completed': 'uncompleted';
        return `${status} ${this.todo.title}`;
    }

    // Vérifie si le todo correspond a un filtre
    matchesFilter(fiter: TodoFilter): boolean {
        switch (fiter) {
            case 'active':
                return !this.todo.completed;
            case 'completed':
                return !this.todo.completed;
            case 'all':
            default:
                return true;
        }
    }
}