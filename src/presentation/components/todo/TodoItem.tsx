import { useState } from "react";
import type { Todo } from "../../../domain/entities/Todo";
import { Button } from "../common/Button";
import { formatRelativeDate } from "../../../shared/utils/formatters";

interface TodoItemProps {
      todo: Todo;
      onToggle: (id: string) => void;
      onDelete: (id: string) => void;
      onUpdate: (id: string, data: { title: string; description?: string }) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
      const [isEditing, setIsEditing] = useState(false);
      const [editTitle, setEditTitle] = useState(todo.title);
      const [editDescription, setEditDescription] = useState(todo.description || '');

      const handleSave = () => {
      if (editTitle.trim().length >= 3) {
            onUpdate(todo.id, {
                  title: editTitle.trim(),
                  description: editDescription.trim() || undefined,
            });
            setIsEditing(false);
      }
  };

      const handleCancel = () => {
            setEditTitle(todo.title);
            setEditDescription(todo.description || '');
            setIsEditing(false);
      };

      if (isEditing) {
            return (
                  <div className="bg-white p-4 rounded-lg shadow-md border-2 border-blue-500 space-y-3">
                        <input
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                              autoFocus
                        />
                        <textarea
                              value={editDescription}
                              onChange={(e) => setEditDescription(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                              rows={2}
                        />
                        <div className="flex gap-2">
                              <Button onClick={handleSave} size="sm" disabled={editTitle.trim().length < 3}>
                                    Save
                              </Button>
                              <Button onClick={handleCancel} variant="secondary" size="sm">
                                    Cancel
                              </Button>
                        </div>
                  </div>
            );
      }

  return (
    <div
      className={`bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-all group ${
        todo.completed ? 'opacity-75' : ''
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="mt-1 w-5 h-5 text-blue-500 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
        />

        {/* Contenu */}
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-semibold ${
              todo.completed ? 'line-through text-gray-500' : 'text-gray-900'
            }`}
          >
            {todo.title}
          </h3>
          
          {todo.description && (
            <p className="mt-1 text-sm text-gray-600">{todo.description}</p>
          )}
          
          <p className="mt-2 text-xs text-gray-400">
            Created {formatRelativeDate(todo.createdAt)}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            onClick={() => setIsEditing(true)}
            variant="ghost"
            size="sm"
            className="text-blue-500 hover:text-blue-700"
          >
            Edit
          </Button>
          <Button
            onClick={() => onDelete(todo.id)}
            variant="ghost"
            size="sm"
            className="text-red-500 hover:text-red-700"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}