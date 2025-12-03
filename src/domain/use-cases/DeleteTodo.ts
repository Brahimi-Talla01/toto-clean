import type { ITodoRepository } from "../repositories/ITodoRepository";

export class DeleteTodo {
      private todoRepository: ITodoRepository;

      constructor(todoRepository: ITodoRepository) {
            this.todoRepository = todoRepository;
      }

      async execute(id: string): Promise<void> {
            if (!id || id.trim() === '') {
                  throw new Error("Todo ID is required");
            }

            // Vérifier que le todo existe
            const existingTodo = this.todoRepository.getById(id);
            if (!existingTodo) {
                  throw new Error("Todo not found");
            }

            // Supprimer via le repository
            await this.todoRepository.delete(id);
      }
}