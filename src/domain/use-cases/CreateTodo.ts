import { type ITodoRepository } from "../repositories/ITodoRepository";
import { type Todo, type CreateTodoDTO, TodoEntity } from "../entities/Todo";


export class CreateTodo {
    private todoRepository: ITodoRepository;

    constructor(todoRepository: ITodoRepository) {
        this.todoRepository = todoRepository;
    }

    async execute(data: CreateTodoDTO): Promise<Todo> {

        // Validation des données
        const validation = TodoEntity.isValid(data);

        if (!validation.valid) {
            throw new Error(validation.error || "Validation failed with no error message.");  
        }

        // Nettoyer les données 
        const cleanData: CreateTodoDTO = {
            title: data.title.trim(),
            description: data.description?.trim(),
        };

        // Création du todo via le repository
        const todo = await this.todoRepository.create(cleanData);

        return todo;
    }
}