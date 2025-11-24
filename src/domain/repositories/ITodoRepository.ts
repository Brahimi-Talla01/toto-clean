import { type Todo, type CreateTodoDTO, type UpdateTodoDTO } from "../entities/Todo";


export interface ITodoRepository {

    // Récupération de tous les todos
    getAll(): Promise<Todo[]>;

    // Récupération d'un todo par son ID
    getById(id: string): Promise<Todo | null>;

    // Crée un nouveau todo
    create(data: CreateTodoDTO): Promise<Todo>;

    // Met a jour un todo
    update(id: string, data: UpdateTodoDTO): Promise<Todo>;

    // Supprimer un todo
    delete(id: string): Promise<void>;

    // Toggle le statut completed d'un todo
    toggle(id: string): Promise<Todo>;

    // Supprimer tous les todos complétés
    clearCompleted(): Promise<void>;
}

