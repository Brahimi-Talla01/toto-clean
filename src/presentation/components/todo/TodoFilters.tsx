import type { TodoFilter } from "../../../domain/entities/Todo";
import { Button } from "../common/Button";

interface TodoFiltersProps {
      currentFilter: TodoFilter;
      onFilterChange: (filter: TodoFilter) => void;
      activeCount: number;
      completedCount: number;
      onClearCompleted: () => void;
}

export function TodoFilters({
      currentFilter,
      onFilterChange,
      activeCount,
      completedCount,
      onClearCompleted,
}: TodoFiltersProps) {
      return (
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-md">
                  {/* Compteurs */}
                  <div className="text-sm text-gray-600">
                        <span className="font-semibold">{activeCount}</span> active
                        {activeCount !== 1 && ''} · <span className="font-semibold">{completedCount}</span> completed
                  </div>

                  {/* Filtres */}
                  <div className="flex gap-2">
                        <Button
                              onClick={() => onFilterChange('all')}
                              variant={currentFilter === 'all' ? 'primary' : 'ghost'}
                              size="sm"
                        >
                              All
                        </Button>
                        <Button
                              onClick={() => onFilterChange('active')}
                              variant={currentFilter === 'active' ? 'primary' : 'ghost'}
                              size="sm"
                        >
                              Active
                        </Button>
                        <Button
                              onClick={() => onFilterChange('completed')}
                              variant={currentFilter === 'completed' ? 'primary' : 'ghost'}
                              size="sm"
                        >
                              Completed
                        </Button>
                  </div>

                  {/* Clear completed */}
                  {completedCount > 0 && (
                        <Button onClick={onClearCompleted} variant="danger" size="sm">
                        Clear Completed
                  </Button>
                  )}
            </div>
      );
}
