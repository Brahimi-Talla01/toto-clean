import type { CreateTodoDTO, Todo, UpdateTodoDTO } from "../../domain/entities/Todo";
import type { ITodoRepository } from "../../domain/repositories/ITodoRepository";
import { LocalStorageService } from "../storage/LocalStorageService";

export class LocalStorageTodoRepository implements ITodoRepository {
      private readonly STORAGE_KEY = 'todos';

      //Génère un ID unique
      private generateId(): string {
            return `todo-${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      }

      //Récupère tous les todos depuis la localStorage
      private getAllFromStorage(): Todo[] {
            const todos = LocalStorageService.get<Todo[]>(this.STORAGE_KEY);

            if (!todos) {
                  return [];
            }

            //Conversion des dates string en objets Date
            return todos.map(todo => ({
                  ...todo,
                  createdAt: new Date(todo.createdAt),
                  updatedAt: new Date(todo.updatedAt),
            }))
      }

      //sauvegarde de tous les todos dans la localStorage
      private saveAllToStorage(todos: Todo[]): void {
            LocalStorageService.set(this.STORAGE_KEY, todos);
      }

      //Récupérer tous les todos
      async getAll(): Promise<Todo[]> {
            return this.getAllFromStorage();
      }

      //Récupère un todo par son ID
      async getById(id: string): Promise<Todo | null> {
            const todos = this.getAllFromStorage();
            const todo = todos.find(t => t.id === id);
            return todo || null
      }

      //Crée un nouvel todo
      async create(data: CreateTodoDTO): Promise<Todo> {
            const todos = this.getAllFromStorage();

            const newTodo: Todo = {
                  id: this.generateId(),
                  title: data.title,
                  description: data.description,
                  completed: false,
                  createdAt: new Date(),
                  updatedAt: new Date(),
            };

            todos.push(newTodo);
            this.saveAllToStorage(todos);

            return newTodo;
      }

      //Mettre à jour un todo
      async update(id: string, data: UpdateTodoDTO): Promise<Todo> {
            const todos = this.getAllFromStorage();
            const index = todos.findIndex(t => t.id === id);

            if (index === -1) {
                  throw new Error("Todo not found");
            }

            const updatedTodo: Todo = {
                  ...todos[index],
                  ...(data.title !== undefined && {title: data.title}),
                  ...(data.description !== undefined && { description: data.description }),
                  ...(data.completed !== undefined && { completed: data.completed } ),
                  updatedAt: new Date(),
            };

            todos[index] = updatedTodo;
            this.saveAllToStorage(todos);

            return updatedTodo;
      }

      //Supprimer un todo
      async delete(id: string): Promise<void> {
            const todos = this.getAllFromStorage();
            const filteredTodos = todos.filter(t => t.id !== id);

            if (todos.length === filteredTodos.length) {
                  throw new Error("Todo not found");
            }

            this.saveAllToStorage(filteredTodos);
      }

      //Toggle le statut completed d'un todo
      async toggle(id: string): Promise<Todo> {
            const todos = this.getAllFromStorage();
            const index = todos.findIndex(t => t.id === id);

            if (index === -1) {
                  throw new Error("Todo not found");
            }

            const updatedTodo: Todo = {
                  ...todos[index],
                  completed: !todos[index].completed,
                  updatedAt: new Date(),
            };

            todos[index] = updatedTodo;
            this.saveAllToStorage(todos);

            return updatedTodo;
      }

      //Supprimer tous les todos complétés
      async clearCompleted(): Promise<void> {
            const todos = this.getAllFromStorage();
            const activeTodos = todos.filter(t => !t.completed);
            this.saveAllToStorage(activeTodos);
      }
}