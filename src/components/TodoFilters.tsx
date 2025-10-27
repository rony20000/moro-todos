import type { TodoFilter } from '../types/todo';

interface TodoFiltersProps {
  currentFilter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
}

function TodoFilters({ currentFilter, onFilterChange }: TodoFiltersProps) {
  return (
    <div className="todo-filters" role="group" aria-label="Filter todos">
      <button
        className={currentFilter === 'all' ? 'active' : ''}
        onClick={() => onFilterChange('all')}
        aria-pressed={currentFilter === 'all'}
        aria-label="Show all todos"
      >
        All
      </button>
      <button
        className={currentFilter === 'active' ? 'active' : ''}
        onClick={() => onFilterChange('active')}
        aria-pressed={currentFilter === 'active'}
        aria-label="Show active todos"
      >
        Active
      </button>
      <button
        className={currentFilter === 'completed' ? 'active' : ''}
        onClick={() => onFilterChange('completed')}
        aria-pressed={currentFilter === 'completed'}
        aria-label="Show completed todos"
      >
        Completed
      </button>
    </div>
  );
}

export default TodoFilters;
