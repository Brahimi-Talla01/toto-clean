import type { Todo } from "../../../domain/entities/Todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
      todos: Todo[];
      onToggle: (id: string) => void;
      onDelete: (id: string) => void;
      onUpdate: (id: string, data: { title: string; description?: string }) => void;
}

export function TodoList({ todos, onToggle, onDelete, onUpdate }: TodoListProps) {
      if (todos.length === 0) {
            return (
                  <div className="text-center py-12">
                        <div className="text-6xl mb-4">📝</div>
                        <p className="text-xl text-gray-500">No todos yet!</p>
                        <p className="text-sm text-gray-400 mt-2">Add your first todo above</p>
                  </div>
            );
      }

      return (
            <div className="space-y-3">
                  {todos.map((todo) => (
                        <TodoItem
                              key={todo.id}
                              todo={todo}
                              onToggle={onToggle}
                              onDelete={onDelete}
                              onUpdate={onUpdate}
                        />
                  ))}
            </div>
      );
}
