document.addEventListener('DOMContentLoaded', () => {
  const todoForm = document.getElementById('todoForm');
  const todoInput = document.getElementById('todoInput');
  const todoList = document.getElementById('todoList');
  const STORAGE_KEY = 'todos';

  function loadTodos() {
    const stored = localStorage.getItem(STORAGE_KEY);
    try {
      return stored ? JSON.parse(stored) : [];
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }
  }

  function saveTodos(todos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  function render() {
    const todos = loadTodos();
    todoList.innerHTML = '';
    todos.forEach((t, i) => {
      const li = document.createElement('li');
      li.dataset.index = i;
      li.className = t.completed ? 'completed' : '';
      const span = document.createElement('span');
      span.textContent = t.text;
      span.addEventListener('click', () => toggleTodo(i));
      const delBtn = document.createElement('button');
      delBtn.textContent = '×';
      delBtn.className = 'delete';
      delBtn.addEventListener('click', () => deleteTodo(i));
      li.append(span, delBtn);
      todoList.append(li);
    });
  }

  function addTodo(text) {
    if (!text.trim()) return;
    const todos = loadTodos();
    todos.push({ text, completed: false });
    saveTodos(todos);
    render();
  }

  function toggleTodo(idx) {
    const todos = loadTodos();
    if (idx < 0 || idx >= todos.length) return;
    todos[idx].completed = !todos[idx].completed;
    saveTodos(todos);
    render();
  }

  function deleteTodo(idx) {
    const todos = loadTodos();
    if (idx < 0 || idx >= todos.length) return;
    todos.splice(idx, 1);
    saveTodos(todos);
    render();
  }

  todoForm.addEventListener('submit', e => {
    e.preventDefault();
    addTodo(todoInput.value);
    todoInput.value = '';
  });

  render();
});