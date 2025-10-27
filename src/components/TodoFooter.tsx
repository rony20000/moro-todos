import { useMemo, useCallback } from 'react';
import {
  useGetTodosQuery,
  useDeleteTodoMutation,
  useCompleteTodoMutation,
} from '../services/todoApi';
import { filterTodos } from '../utils/todoFilters';
import type { TodoFilter } from '../types/todo';

interface TodoFooterProps {
  filter: TodoFilter;
}

function TodoFooter({ filter }: TodoFooterProps) {
  const { data: todos } = useGetTodosQuery();
  const [deleteTodo] = useDeleteTodoMutation();
  const [completeTodo] = useCompleteTodoMutation();

  const allTodos = useMemo(() => todos || [], [todos]);

  const activeTodos = useMemo(
    () => allTodos.filter((todo) => !todo.completed),
    [allTodos]
  );

  const completedTodos = useMemo(
    () => allTodos.filter((todo) => todo.completed),
    [allTodos]
  );

  const visibleTodos = useMemo(
    () => filterTodos(allTodos, filter),
    [allTodos, filter]
  );

  const handleCompleteAll = useCallback(async () => {
    const incompleteTodos = visibleTodos.filter((todo) => !todo.completed);

    try {
      await Promise.all(
        incompleteTodos.map((todo) => completeTodo(todo.id).unwrap())
      );
    } catch (error) {
      console.error('Failed to complete all todos:', error);
    }
  }, [visibleTodos, completeTodo]);

  const handleDeleteCompleted = useCallback(async () => {
    try {
      await Promise.all(
        completedTodos.map((todo) => deleteTodo(todo.id).unwrap())
      );
    } catch (error) {
      console.error('Failed to delete completed todos:', error);
    }
  }, [completedTodos, deleteTodo]);

  if (allTodos.length === 0) {
    return null;
  }

  return (
    <div className="todo-footer">
      <div className="todo-count" role="status" aria-live="polite">
        <span>{activeTodos.length} {activeTodos.length === 1 ? 'item' : 'items'} left</span>
        <span className="completed-count">{completedTodos.length} completed</span>
      </div>
      <div className="todo-actions">
        {visibleTodos.some((todo) => !todo.completed) && (
          <button
            onClick={handleCompleteAll}
            className="action-button"
            aria-label="Mark all visible todos as complete"
          >
            Complete all visible
          </button>
        )}
        {completedTodos.length > 0 && (
          <button
            onClick={handleDeleteCompleted}
            className="action-button"
            aria-label="Delete all completed todos"
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
}

export default TodoFooter;
