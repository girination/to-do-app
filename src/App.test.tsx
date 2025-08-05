// App.test.tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import '@testing-library/jest-dom';

describe('To-Do App Tests', () => {
  test('renders heading', () => {
    render(<App />);
    expect(screen.getByText(/to-do list/i)).toBeInTheDocument();
  });

  test('can add a todo item', () => {
    render(<App />);
    const input = screen.getByTestId('todo-input');
    const addBtn = screen.getByTestId('add-btn');

    fireEvent.change(input, { target: { value: 'Write tests' } });
    fireEvent.click(addBtn);

    expect(screen.getByText('Write tests')).toBeInTheDocument();
  });

  test('can toggle todo done state', () => {
    render(<App />);
    const input = screen.getByTestId('todo-input');
    const addBtn = screen.getByTestId('add-btn');

    fireEvent.change(input, { target: { value: 'Do homework' } });
    fireEvent.click(addBtn);

    const toggleBtn = screen.getByText('Done');
    fireEvent.click(toggleBtn);

    expect(toggleBtn).toHaveTextContent('Undo');
  });

  test('can delete a todo item', () => {
    render(<App />);
    const input = screen.getByTestId('todo-input');
    const addBtn = screen.getByTestId('add-btn');

    fireEvent.change(input, { target: { value: 'Remove me' } });
    fireEvent.click(addBtn);

    const deleteBtn = screen.getByText('❌');
    fireEvent.click(deleteBtn);

    expect(screen.queryByText('Remove me')).not.toBeInTheDocument();
  });

  test('❌ fails when checking for wrong todo', () => {
    render(<App />);
    expect(screen.getByText('This should fail')).toBeInTheDocument(); //intentional fail
  });
});
