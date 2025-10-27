import { useMemo } from 'react';
import { useGetTodosQuery } from '../services/todoApi';
import TodoItem from './TodoItem';
import { filterTodos } from '../utils/todoFilters';
import type { TodoFilter } from '../types/todo';

interface TodoListProps {
  filter: TodoFilter;
}

function TodoList({ filter }: TodoListProps) {
  const { data: todos, isLoading, isError } = useGetTodosQuery();

  const filteredTodos = useMemo(
    () => filterTodos(todos || [], filter),
    [todos, filter]
  );

  if (isLoading) {
    return <div className="loading">Loading todos...</div>;
  }

  if (isError) {
    return <div className="error">Failed to load todos. Please try again.</div>;
  }

  if (filteredTodos.length === 0) {
    return <div className="empty">No todos to display</div>;
  }

  return (
    <ul className="todo-list" role="list" aria-label="Todo items">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

export default TodoList;
