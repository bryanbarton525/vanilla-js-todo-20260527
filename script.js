(() => {
  const STORAGE_KEY = 'todos';

  function loadTodos() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  function saveTodos(todos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  function addTodo(text) {
    const todos = loadTodos();
    const todo = { id: Date.now(), text, completed: false };
    todos.push(todo);
    saveTodos(todos);
    return todo;
  }

  function toggleComplete(id) {
    const todos = loadTodos();
    const idx = todos.findIndex(t => t.id === id);
    if (idx !== -1) {
      todos[idx].completed = !todos[idx].completed;
      saveTodos(todos);
      return todos[idx];
    }
    return null;
  }

  function deleteTodo(id) {
    let todos = loadTodos();
    const prevLength = todos.length;
    todos = todos.filter(t => t.id !== id);
    if (todos.length !== prevLength) {
      saveTodos(todos);
      return true;
    }
    return false;
  }

  // Expose API to global scope for demo/testing
  window.todoApp = { addTodo, toggleComplete, deleteTodo, loadTodos };
})();