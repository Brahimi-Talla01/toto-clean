import { TodoEntity, type Todo, type TodoFilter } from "../entities/Todo";
import type { ITodoRepository } from "../repositories/ITodoRepository";

export class GetAllTodo {
      private todoRepository: ITodoRepository;

      constructor(todoRepository: ITodoRepository) {
            this.todoRepository = todoRepository;
      }

      async execute(fiter: TodoFilter = 'all'): Promise<Todo[]> {
            //Récupérer tous les todos
            const todos = await this.todoRepository.getAll();

            //Appliquer le filtre
            if (fiter === "all") {
                  return todos;
            }

            return todos.filter(todo => {
                  const todoEntity = new TodoEntity(todo);
                  return todoEntity.matchesFilter(fiter);
            })
      }

      //Compte le nombre de todos actifs
      async countActive(): Promise<number> {
            const todos = await this.todoRepository.getAll();
            return todos.filter(todo => !todo.completed).length;
      }
}