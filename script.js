"use strict";

const STORAGE_KEY = 'todos';

/**
 * Retrieve todos from localStorage. If the stored data is malformed, an empty array is returned.
 * @returns {Array<{id: string, text: string, completed: boolean}>}
 */
function loadTodos() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    const parsed = JSON.parse(data);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (e) {
    console.warn('Failed to parse todos from localStorage:', e);
  }
  return [];
}

/**
 * Persist the provided todos array to localStorage.
 * @param {Array} todos
 */
function saveTodos(todos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (e) {
    console.error('Failed to save todos to localStorage:', e);
  }
}

/**
 * Render the list of todos into the DOM.
 * @param {Array<{id: string, text: string, completed: boolean}>} todos
 */
function renderTodos(todos) {
  const todoList = document.getElementById('todoList');
  todoList.innerHTML = '';
  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.dataset.id = todo.id;
    li.innerHTML = `
      <label>
        <input type="checkbox" ${todo.completed ? 'checked' : ''} />
        <span class="todo-text">${todo.text}</span>
      </label>
      <button class="delete-btn" aria-label="Delete todo">✕</button>
    `;
    todoList.appendChild(li);
  });
}

/**
 * Add a new todo with the provided text.
 * @param {string} text
 */
function addTodo(text) {
  if (!text.trim()) return;
  const todos = loadTodos();
  todos.push({ id: Date.now().toString(), text: text.trim(), completed: false });
  saveTodos(todos);
  renderTodos(todos);
}

/**
 * Toggle the completed state of a todo by ID.
 * @param {string} id
 */
function toggleTodo(id) {
  const todos = loadTodos();
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;
  todo.completed = !todo.completed;
  saveTodos(todos);
  renderTodos(todos);
}

/**
 * Delete a todo by ID.
 * @param {string} id
 */
function deleteTodo(id) {
  let todos = loadTodos();
  todos = todos.filter((t) => t.id !== id);
  saveTodos(todos);
  renderTodos(todos);
}

// Initial rendering
document.addEventListener('DOMContentLoaded', () => {
  renderTodos(loadTodos());

  const todoForm = document.getElementById('todoForm');
  const todoInput = document.getElementById('todoInput');
  const todoList = document.getElementById('todoList');

  // Handle form submission
  todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addTodo(todoInput.value);
    todoInput.value = '';
  });

  // Delegate click events for checkbox and delete button
  todoList.addEventListener('click', (e) => {
    const target = e.target;
    const li = target.closest('li');
    if (!li) return;
    const id = li.dataset.id;

    if (target.type === 'checkbox') {
      toggleTodo(id);
    } else if (target.classList.contains('delete-btn')) {
      deleteTodo(id);
    }
  });
});
