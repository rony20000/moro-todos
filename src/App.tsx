import { useState, useEffect, useCallback } from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';
import TodoFooter from './components/TodoFooter';
import type { TodoFilter } from './types/todo';
import './App.css';

function App() {
  const [filter, setFilter] = useState<TodoFilter>('all');

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case '1':
          e.preventDefault();
          setFilter('all');
          break;
        case '2':
          e.preventDefault();
          setFilter('active');
          break;
        case '3':
          e.preventDefault();
          setFilter('completed');
          break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  return (
    <div className="app">
      <h1>todos</h1>
      <div className="todo-container">
        <TodoInput />
        <TodoList filter={filter} />
        <TodoFilters currentFilter={filter} onFilterChange={setFilter} />
        <TodoFooter filter={filter} />
      </div>
      <div className="keyboard-shortcuts">
        <p>Keyboard shortcuts: Ctrl+1 (All) | Ctrl+2 (Active) | Ctrl+3 (Completed)</p>
      </div>
    </div>
  );
}

export default App;
