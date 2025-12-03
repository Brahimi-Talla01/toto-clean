import type { ITodoRepository } from "../repositories/ITodoRepository";

export class clearCompleted {
      private todoRepository: ITodoRepository;

      constructor(todoRepository: ITodoRepository) {
            this.todoRepository = todoRepository;
      }

      async execute(): Promise<void> {
            // Supprimer les todos déjà complétés
            await this.todoRepository.clearCompleted();
      }
}