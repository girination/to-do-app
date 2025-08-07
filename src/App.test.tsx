// App.test.tsx
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import '@testing-library/jest-dom';

import { jest } from '@jest/globals';

// Mock axios with proper implementation - don't reference jest inside the factory
jest.mock('axios', () => ({
  __esModule: true,
  default: {
    get: () => Promise.resolve({ data: [] }),
    post: () => Promise.resolve({ data: {} }),
  }
}));

import axios from 'axios';

// Create jest functions after the mock
const mockGet = jest.fn(() => Promise.resolve({ data: [] }));
const mockPost = jest.fn(() => Promise.resolve({ data: {} }));

// Override the mocked functions
(axios.get as any) = mockGet;
(axios.post as any) = mockPost;

describe('To-Do App Tests', () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
    // Set up default mock responses
    mockGet.mockResolvedValue({ data: [] });
    mockPost.mockResolvedValue({ data: {} });
  });

  test('renders heading', async () => {
    render(<App />);
    // Wait for the component to finish loading (axios call to complete)
    await waitFor(() => {
      expect(screen.getByText(/to-do list/i)).toBeInTheDocument();
    });
  });

  test('can add a todo item', async () => {
    render(<App />);
    
    // Wait for initial load to complete
    await waitFor(() => {
      expect(screen.getByText(/to-do list/i)).toBeInTheDocument();
    });

    const input = screen.getByTestId('todo-input');
    const addBtn = screen.getByTestId('add-btn');

    fireEvent.change(input, { target: { value: 'Write tests' } });
    fireEvent.click(addBtn);

    // Wait for the todo to appear
    await waitFor(() => {
      expect(screen.getByText('Write tests')).toBeInTheDocument();
    });
  });

  test('can toggle todo done state', async () => {
    render(<App />);
    
    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByText(/to-do list/i)).toBeInTheDocument();
    });

    const input = screen.getByTestId('todo-input');
    const addBtn = screen.getByTestId('add-btn');

    fireEvent.change(input, { target: { value: 'Do homework' } });
    fireEvent.click(addBtn);

    // Wait for todo to be added
    await waitFor(() => {
      expect(screen.getByText('Do homework')).toBeInTheDocument();
    });

    const toggleBtn = screen.getByText('Done');
    fireEvent.click(toggleBtn);

    // Wait for state change
    await waitFor(() => {
      expect(toggleBtn).toHaveTextContent('Undo');
    });
  });

  test('can delete a todo item', async () => {
    render(<App />);
    
    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByText(/to-do list/i)).toBeInTheDocument();
    });

    const input = screen.getByTestId('todo-input');
    const addBtn = screen.getByTestId('add-btn');

    fireEvent.change(input, { target: { value: 'Remove me' } });
    fireEvent.click(addBtn);

    // Wait for todo to be added
    await waitFor(() => {
      expect(screen.getByText('Remove me')).toBeInTheDocument();
    });

    const deleteBtn = screen.getByText('❌');
    fireEvent.click(deleteBtn);

    // Wait for todo to be removed
    await waitFor(() => {
      expect(screen.queryByText('Remove me')).not.toBeInTheDocument();
    });
  });

  test('❌ fails when checking for wrong todo', async () => {
    render(<App />);
    
    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByText(/to-do list/i)).toBeInTheDocument();
    });

    expect(screen.getByText('This should fail')).toBeInTheDocument(); //intentional fail
  });
});