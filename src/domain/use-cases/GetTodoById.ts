import type { Todo } from "../entities/Todo";
import type { ITodoRepository } from "../repositories/ITodoRepository";

export class GetTodoById {
      private todoRepository: ITodoRepository;

      constructor(todoRepository: ITodoRepository) {
            this.todoRepository = todoRepository;
      }

      async execute(id: string): Promise<Todo> {
            if (!id || id.trim() === '') {
                  throw new Error("Todo ID is required");
            }

            const todo = await this.todoRepository.getById(id);

            if (!todo) {
                  throw new Error("Todo not found");
            }

            return todo;
      }
}
