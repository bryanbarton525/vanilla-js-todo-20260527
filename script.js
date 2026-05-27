document.addEventListener('DOMContentLoaded', () => {
  const todoInput = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');
  const form = document.getElementById('new-todo');

  const addTodo = (text) => {
    const li = document.createElement('li');
    li.textContent = text;
    li.addEventListener('click', () => {
      li.classList.toggle('completed');
    });
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'x';
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      li.remove();
    });
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;
    addTodo(text);
    todoInput.value = '';
  });
});