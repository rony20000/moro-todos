import { useState, useCallback } from 'react';
import {
  useDeleteTodoMutation,
  useUpdateTodoMutation,
  useCompleteTodoMutation,
  useIncompleteTodoMutation,
} from '../services/todoApi';
import type { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
}

function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const [deleteTodo] = useDeleteTodoMutation();
  const [updateTodo] = useUpdateTodoMutation();
  const [completeTodo] = useCompleteTodoMutation();
  const [incompleteTodo] = useIncompleteTodoMutation();

  const handleToggle = useCallback(async () => {
    try {
      if (todo.completed) {
        await incompleteTodo(todo.id).unwrap();
      } else {
        await completeTodo(todo.id).unwrap();
      }
    } catch (error) {
      console.error('Failed to toggle todo:', error);
    }
  }, [todo.completed, todo.id, completeTodo, incompleteTodo]);

  const handleDelete = useCallback(async () => {
    try {
      await deleteTodo(todo.id).unwrap();
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  }, [todo.id, deleteTodo]);

  const handleEdit = useCallback(() => {
    setIsEditing(true);
    setEditText(todo.text);
  }, [todo.text]);

  const handleSave = useCallback(async () => {
    const trimmedText = editText.trim();

    if (!trimmedText || trimmedText === todo.text) {
      setIsEditing(false);
      setEditText(todo.text);
      return;
    }

    try {
      await updateTodo({ id: todo.id, text: trimmedText }).unwrap();
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  }, [editText, todo.id, todo.text, updateTodo]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditText(todo.text);
    }
  }, [handleSave, todo.text]);

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="todo-checkbox"
          aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="todo-edit-input"
            autoFocus
            aria-label="Edit todo text"
          />
        ) : (
          <span className="todo-text" onDoubleClick={handleEdit}>
            {todo.text}
          </span>
        )}
      </div>
      <button
        onClick={handleDelete}
        className="todo-delete"
        aria-label={`Delete "${todo.text}"`}
      >
        ×
      </button>
    </li>
  );
}

export default TodoItem;
