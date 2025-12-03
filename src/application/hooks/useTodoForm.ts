import { useState, type FormEvent } from "react";
import type { CreateTodoDTO } from "../../domain/entities/Todo";

interface UseTodoFormReturn {
      title: string;
      description: string;
      setTitle: (title: string) => void;
      setDescription: (description: string) => void;
      handleSubmit: (onSubmit: (data: CreateTodoDTO) => Promise<void>) => (e: FormEvent) => Promise<void>;
      reset: () => void;
      isValid: boolean;
}


 // Hook pour gérer le formulaire de création de todo
export function useTodoForm(): UseTodoFormReturn {
      const [title, setTitle] = useState('');
      const [description, setDescription] = useState('');


      // Gère la soumission du formulaire
      const handleSubmit = (onSubmit: (data: CreateTodoDTO) => Promise<void>) => {
            return async (e: FormEvent) => {
                  e.preventDefault();

                  if (!title.trim()) {
                        return;
                  }

                  const data: CreateTodoDTO = {
                        title: title.trim(),
                        description: description.trim() || undefined,
                  };

                  try {
                        await onSubmit(data);
                        reset();
                  } catch (error) {
                        console.error('Error submitting form:', error);
                  }
            };
      };


      // Reset le formulaire
      const reset = () => {
            setTitle('');
            setDescription('');
      };


      // Vérifie si le formulaire est valide
      const isValid = title.trim().length >= 3 && title.trim().length <= 100;

      return {
            title,
            description,
            setTitle,
            setDescription,
            handleSubmit,
            reset,
            isValid,
      };
}
