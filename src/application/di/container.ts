import type { ITodoRepository } from "../../domain/repositories/ITodoRepository";
import { clearCompleted } from "../../domain/use-cases/ClearCompleted";
import { CreateTodo } from "../../domain/use-cases/CreateTodo";
import { DeleteTodo } from "../../domain/use-cases/DeleteTodo";
import { GetAllTodo } from "../../domain/use-cases/GetAllTodos";
import { GetTodoById } from "../../domain/use-cases/GetTodoById";
import { ToggleTodo } from "../../domain/use-cases/ToggleTodo";
import { UpdateTodo } from "../../domain/use-cases/UpdateTodo";
import { LocalStorageTodoRepository } from "../../infrastructure/repositories/LocalStorageTodoRepository";

class DIContainer {
      // Repository 
      private _todoRepository: ITodoRepository | null = null;

      // Use Cases 
      private _createTodo: CreateTodo | null = null;
      private _getAllTodos: GetAllTodo | null = null;
      private _getTodoById: GetTodoById | null = null;
      private _updateTodo: UpdateTodo | null = null;
      private _deleteTodo: DeleteTodo | null = null;
      private _toggleTodo: ToggleTodo | null = null;
      private _clearCompleted: clearCompleted | null = null;


      // Récupère le repository (lazy initialization)
      get todoRepository(): ITodoRepository {
            if (!this._todoRepository) {
                  this._todoRepository = new LocalStorageTodoRepository();
            }
            return this._todoRepository;
      }


      // Récupère le use case CreateTodo
      get createTodo(): CreateTodo {
            if (!this._createTodo) {
                  this._createTodo = new CreateTodo(this.todoRepository);
            }
            return this._createTodo;
      }

      // Récupère le use case GetAllTodos
      get getAllTodos(): GetAllTodo {
            if (!this._getAllTodos) {
                  this._getAllTodos = new GetAllTodo(this.todoRepository);
            }
            return this._getAllTodos;
      }


      // Récupère le use case GetTodoById
      get getTodoById(): GetTodoById {
            if (!this._getTodoById) {
                  this._getTodoById = new GetTodoById(this.todoRepository);
            }
            return this._getTodoById;
      }


      // Récupère le use case UpdateTodo
      get updateTodo(): UpdateTodo {
            if (!this._updateTodo) {
                  this._updateTodo = new UpdateTodo(this.todoRepository);
            }
            return this._updateTodo;
      }


      // Récupère le use case DeleteTodo
      get deleteTodo(): DeleteTodo {
            if (!this._deleteTodo) {
                  this._deleteTodo = new DeleteTodo(this.todoRepository);
            }
            return this._deleteTodo;
      }


      // Récupère le use case ToggleTodo
      get toggleTodo(): ToggleTodo {
            if (!this._toggleTodo) {
                  this._toggleTodo = new ToggleTodo(this.todoRepository);
            }
            return this._toggleTodo;
      }


      // Récupère le use case ClearCompleted
      get clearCompleted(): clearCompleted {
            if (!this._clearCompleted) {
                  this._clearCompleted = new clearCompleted(this.todoRepository);
            }
            return this._clearCompleted;
      }


      // Reset le container 
      reset(): void {
            this._todoRepository = null;
            this._createTodo = null;
            this._getAllTodos = null;
            this._getTodoById = null;
            this._updateTodo = null;
            this._deleteTodo = null;
            this._toggleTodo = null;
            this._clearCompleted = null;
      }
}

// Export une instance unique 
export const container = new DIContainer();