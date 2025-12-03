import { useTodos } from "../../application/hooks";
import { Card } from "../components/common/Card";
import { TodoFilters } from "../components/todo/TodoFilters";
import { TodoForm } from "../components/todo/TodoForm";
import { TodoList } from "../components/todo/TodoList";

export function TodoPage() {
      const {
            filteredTodos,
            loading,
            error,
            filter,
            activeCount,
            completedCount,
            createTodo,
            updateTodo,
            deleteTodo,
            toggleTodo,
            clearCompleted,
            setFilter,
      } = useTodos();

      return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
                  <div className="max-w-3xl mx-auto">
                        {/* Header */}
                        <header className="text-center mb-8">
                              <h1 className="text-5xl font-bold text-gray-800 mb-2">
                                    Todo App
                              </h1>
                              <p className="text-gray-600">Clean Architecture Learning</p>
                        </header>

                        {/* Erreur globale */}
                        {error && (
                              <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                                    <p className="font-semibold">Error:</p>
                                    <p>{error}</p>
                              </div>
                        )}

                        {/* Formulaire d'ajout */}
                        <Card className="mb-6">
                              <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Todo</h2>
                              <TodoForm onSubmit={createTodo} />
                        </Card>

                        {/* Filtres */}
                        <div className="mb-6">
                              <TodoFilters
                                    currentFilter={filter}
                                    onFilterChange={setFilter}
                                    activeCount={activeCount}
                                    completedCount={completedCount}
                                    onClearCompleted={clearCompleted}
                              />
                        </div>

                        {/* Liste des todos */}
                        <Card>
                              {loading ? (
                                    <div className="text-center py-12">
                                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                                    <p className="mt-4 text-gray-600">Loading todos...</p>
                                    </div>
                              ) : (
                                    <TodoList
                                    todos={filteredTodos}
                                    onToggle={toggleTodo}
                                    onDelete={deleteTodo}
                                    onUpdate={(id, data) => updateTodo(id, data)}
                                    />
                              )}
                        </Card>

                        {/* Footer */}
                        <footer className="text-center mt-8 text-sm text-gray-500">
                              <p>Built with Clean todo list </p>
                              <p className="mt-1">React + TypeScript + Tailwind CSS</p>
                        </footer>
                  </div>
            </div>
      );
}
