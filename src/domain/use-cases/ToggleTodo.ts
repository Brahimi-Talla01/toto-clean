import type { Todo } from "../entities/Todo";
import type { ITodoRepository } from "../repositories/ITodoRepository";

export class ToggleTodo {
      private todoRepository: ITodoRepository;

      constructor(todoRepository: ITodoRepository) {
            this.todoRepository = todoRepository;
      }

      async execute(id: string): Promise<Todo> {
            if (!id || id.trim() === '') {
                  throw new Error("Todo ID is required");
            }

            // Vérifier que le todo existe
            const existingTodo = this.todoRepository.getById(id);
            if (!existingTodo) {
                  throw new Error("Todo not found");
            }

            // Toggle via le repository
            const updatedTodo = await this.todoRepository.toggle(id);

            return updatedTodo;
      }
}