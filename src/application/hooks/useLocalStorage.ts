import { useEffect, useState } from "react";


// Hook pour synchroniser un état avec localStorage
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
      // Récupère la valeur initiale depuis localStorage
      const [storedValue, setStoredValue] = useState<T>(() => {
            try {
                  const item = window.localStorage.getItem(key);
                  return item ? JSON.parse(item) : initialValue;
            } catch (error) {
                  console.error(`Error reading localStorage key "${key}":`, error);
                  return initialValue;
            }
      });

      // Met à jour localStorage quand la valeur change
      useEffect(() => {
            try {
                  window.localStorage.setItem(key, JSON.stringify(storedValue));
            } catch (error) {
                  console.error(`Error setting localStorage key "${key}":`, error);
            }
      }, [key, storedValue]);

      return [storedValue, setStoredValue];
}