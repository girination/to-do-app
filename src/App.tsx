// App.tsx
import React, { useState, useEffect } from 'react';
import './App.css';
import axios from 'axios';

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

const BACKEND_URL = 'http://localhost:5000';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');

  // Load todos from the backend
  useEffect(() => {
    axios.get(`${BACKEND_URL}/todos`)
      .then((res) => setTodos(res.data))
      .catch((err) => console.error('Failed to fetch todos:', err));
  }, []);

  // Save todos to the backend on every change
  useEffect(() => {
    axios.post(`${BACKEND_URL}/todos`, todos)
      .catch((err) => console.error('Failed to save todos:', err));
  }, [todos]);

  const addTodo = () => {
    if (!newTodo.trim()) return;
    const todo: Todo = {
      id: Date.now(),
      text: newTodo,
      done: false,
    };
    setTodos([...todos, todo]);
    setNewTodo('');
  };

  const toggleDone = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const downloadTodos = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(todos, null, 2));
    const link = document.createElement('a');
    link.setAttribute("href", dataStr);
    link.setAttribute("download", "todos.json");
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <main className="App">
      <h1>To-Do List</h1>

      <section className="todo-input">
        <input
          data-testid="todo-input"
          type="text"
          placeholder="Add a task..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button data-testid="add-btn" onClick={addTodo}>Add</button>
        <button onClick={downloadTodos} style={{ marginLeft: '10px' }}>Download Todos</button>
      </section>

      <ul className="todo-list" data-testid="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <span onClick={() => toggleDone(todo.id)} data-testid={`todo-text-${todo.id}`}>
              {todo.text}
            </span>
            <div className="actions">
              <button onClick={() => toggleDone(todo.id)} data-testid={`toggle-btn-${todo.id}`}>
                {todo.done ? 'Undo' : 'Done'}
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="delete-btn"
                data-testid={`delete-btn-${todo.id}`}
              >
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default App;
