import { useCallback, useEffect, useState } from "react";
import type { CreateTodoDTO, Todo, TodoFilter, UpdateTodoDTO } from "../../domain/entities/Todo";
import { container } from "../di/container";

interface UseTodosReturn {
      // État
      todos: Todo[];
      filteredTodos: Todo[];
      loading: boolean;
      error: string | null;
      filter: TodoFilter;
      activeCount: number;
      completedCount: number;
      
      // Actions
      createTodo: (data: CreateTodoDTO) => Promise<void>;
      updateTodo: (id: string, data: UpdateTodoDTO) => Promise<void>;
      deleteTodo: (id: string) => Promise<void>;
      toggleTodo: (id: string) => Promise<void>;
      clearCompleted: () => Promise<void>;
      setFilter: (filter: TodoFilter) => void;
      refreshTodos: () => Promise<void>;
}


 // Hook pour gérer les todos
export function useTodos(): UseTodosReturn {
      const [todos, setTodos] = useState<Todo[]>([]);
      const [filter, setFilter] = useState<TodoFilter>('all');
      const [loading, setLoading] = useState<boolean>(false);
      const [error, setError] = useState<string | null>(null);


      // Charge tous les todos
      const loadTodos = useCallback(async () => {
            setLoading(true);
            setError(null);

            try {
                  const allTodos = await container.getAllTodos.execute('all');
                  setTodos(allTodos);
            } catch (err) {
                  const errorMessage = err instanceof Error ? err.message : 'Failed to load todos';
                  setError(errorMessage);
                  console.error('Error loading todos:', err);
            } finally {
                  setLoading(false);
            }
      }, []);


      // Charge les todos au montage du composant
      useEffect(() => {
            loadTodos();
      }, [loadTodos]);


      // Filtre les todos selon le filtre actif
      const filteredTodos = todos.filter(todo => {
            switch (filter) {
                  case 'active':
                        return !todo.completed;
                  case 'completed':
                        return todo.completed;
                  case 'all':
                  default:
                        return true;
            }
      });


      // Calcule le nombre de todos actifs et complétés
      const activeCount = todos.filter(t => !t.completed).length;
      const completedCount = todos.filter(t => t.completed).length;


      // Crée un nouveau todo
      const createTodo = useCallback(async (data: CreateTodoDTO) => {
            setError(null);

            try {
                  await container.createTodo.execute(data);
                  await loadTodos(); // Recharge la liste
            } catch (err) {
                  const errorMessage = err instanceof Error ? err.message : 'Failed to create todo';
                  setError(errorMessage);
                  throw err; // Re-throw pour que le composant puisse gérer l'erreur
            }
      }, [loadTodos]);


      // Met à jour un todo
      const updateTodo = useCallback(async (id: string, data: UpdateTodoDTO) => {
            setError(null);

            try {
                  await container.updateTodo.execute(id, data);
                  await loadTodos();
            } catch (err) {
                  const errorMessage = err instanceof Error ? err.message : 'Failed to update todo';
                  setError(errorMessage);
                  throw err;
            }
      }, [loadTodos]);


      // Supprime un todo
      const deleteTodo = useCallback(async (id: string) => {
            setError(null);

            try {
                  await container.deleteTodo.execute(id);
                  await loadTodos();
            } catch (err) {
                  const errorMessage = err instanceof Error ? err.message : 'Failed to delete todo';
                  setError(errorMessage);
                  throw err;
            }
      }, [loadTodos]);


      // Toggle le statut d'un todo
      const toggleTodo = useCallback(async (id: string) => {
            setError(null);

            try {
                  await container.toggleTodo.execute(id);
                  await loadTodos();
            } catch (err) {
                  const errorMessage = err instanceof Error ? err.message : 'Failed to toggle todo';
                  setError(errorMessage);
                  throw err;
            }
      }, [loadTodos]);


      // Supprime tous les todos complétés
      const clearCompleted = useCallback(async () => {
            setError(null);

            try {
                  await container.clearCompleted.execute();
                  await loadTodos();
            } catch (err) {
                  const errorMessage = err instanceof Error ? err.message : 'Failed to clear completed todos';
                  setError(errorMessage);
                  throw err;
            }
      }, [loadTodos]);

      return {
            // État
            todos,
            filteredTodos,
            loading,
            error,
            filter,
            activeCount,
            completedCount,

            // Actions
            createTodo,
            updateTodo,
            deleteTodo,
            toggleTodo,
            clearCompleted,
            setFilter,
            refreshTodos: loadTodos,
      };
}