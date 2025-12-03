export class LocalStorageService {
      // Sauvegarde desdonnées dans la localStorage
      static set<T>(key: string, value: T): void {
            try {
                  const serializedValue = JSON.stringify(value);
                  localStorage.setItem(key, serializedValue );
            } catch (error) {
                  console.error(`Error saving to localStorage (${key}):`, error);
                  throw new Error("Failed to save data to localStorage");
                  
            }
      }

      // Récupération des données dépuis la localStorage
      static get<T>(key: string): T | null {
            try {
                  const serializedValue = localStorage.getItem(key);

                  if (serializedValue === null) {
                        return null;
                  }

                  return JSON.parse(serializedValue) as T;
            } catch (error) {
                  console.error(`Error reading from localStorage (${key}):`, error);
                  return null;
            }
      }

      //Supprimer une clé de la localStorage
      static remove(key: string): void {
            try {
                  localStorage.removeItem(key);
            } catch (error) {
                  console.error(`Error removing from localStorage (${key}):`, error);
            }
      }

      //Vérifier si une clé existe déjà dans la localStorage
      static has(key: string): boolean {
            return localStorage.getItem(key) !== null;
      }

      // Nettoie tout le localStorage
      static clear(): void {
            try {
                  localStorage.clear();
            } catch (error) {
                  console.error(`Error clearing localStorage:`, error);
            }
      }
}