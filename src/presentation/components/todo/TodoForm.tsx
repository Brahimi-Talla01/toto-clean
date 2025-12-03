import { useTodoForm } from "../../../application/hooks";
import type { CreateTodoDTO } from "../../../domain/entities/Todo";
import { Button } from "../common/Button";
import { Input } from "../common/Input";

interface TodoFormProps {
      onSubmit: (data: CreateTodoDTO) => Promise<void>;
}

export function TodoForm({ onSubmit }: TodoFormProps) {
      const { title, description, setTitle, setDescription, handleSubmit, isValid } = useTodoForm();

      return (
      <div className="space-y-4">
            <div>
                  <Input
                        value={title}
                        onChange={setTitle}
                        placeholder="What needs to be done?"
                        className="text-lg"
                  />
            </div>
            
            <div>
                  <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Description (optional)"
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                  />
            </div>

            <Button 
                  onClick={handleSubmit(onSubmit)}
                  disabled={!isValid} 
                  className="w-full"
            >
                  Add Todo
            </Button>
      </div>
      );
}