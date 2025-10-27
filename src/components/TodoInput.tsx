import { useState, useCallback } from 'react';
import { useCreateTodoMutation } from '../services/todoApi';

function TodoInput() {
  const [text, setText] = useState('');
  const [createTodo, { isLoading }] = useCreateTodoMutation();

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedText = text.trim();
    if (!trimmedText) return;

    try {
      await createTodo({ text: trimmedText }).unwrap();
      setText('');
    } catch (error) {
      console.error('Failed to create todo:', error);
    }
  }, [text, createTodo]);

  return (
    <form onSubmit={handleSubmit} className="todo-input-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="todo-input"
        disabled={isLoading}
        aria-label="New todo input"
        autoFocus
      />
    </form>
  );
}

export default TodoInput;
