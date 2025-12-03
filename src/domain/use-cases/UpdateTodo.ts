import { TodoEntity, type Todo, type UpdateTodoDTO } from "../entities/Todo";
import type { ITodoRepository } from "../repositories/ITodoRepository";

export class UpdateTodo {
      private todoRepository: ITodoRepository;

      constructor(todoRepository: ITodoRepository) {
            this.todoRepository = todoRepository;
      }

      async execute(id: string, data:  UpdateTodoDTO): Promise<Todo> {
            if (!id || id.trim() === "") {
                  throw new Error("Todo ID is required");
            }

            //Vérifier que todo existe
            const existingTodo = await this.todoRepository.getById(id);
            if (!existingTodo) {
                  throw new Error("Todo not found");
            }

            //Valider les nouvelles données si le titre est modifié
            if (data.title !== undefined) {
                  const validation = TodoEntity.isValid({ title: data.title })
                  if (!validation.valid) {
                        throw new Error(validation.error);
                  }
            }

            //Néttoyer les données
            const cleanData: UpdateTodoDTO = {
                  title: data.title?.trim(),
                  description: data.description?.trim(),
                  completed: data.completed,
            }

            //Mettre à jour via le repository
            const updatedTodo = await this.todoRepository.update(id, cleanData);

            return updatedTodo;
      }
}