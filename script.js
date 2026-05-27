document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-input');
  const input = document.getElementById('new-todo');
  const list = document.getElementById('todo-list');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addTodo(text);
    input.value = '';
  });

  function addTodo(text) {
    const li = document.createElement('li');
    li.textContent = text;
    li.style.cursor = 'pointer';
    li.addEventListener('click', () => {
      li.classList.toggle('completed');
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '✕';
    deleteBtn.style.marginLeft = '8px';
    deleteBtn.addEventListener('click', e => {
      e.stopPropagation();
      li.remove();
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);
  }
});