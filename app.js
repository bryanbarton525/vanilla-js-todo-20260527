document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('new-todo');
  const addBtn = document.getElementById('add-btn');
  const list = document.getElementById('todo-list');

  function render() {
    list.innerHTML = '';
    todos.forEach((todo, idx) => {
      const li = document.createElement('li');
      li.className = todo.completed ? 'completed' : '';
      const span = document.createElement('span');
      span.textContent = todo.text;
      const completeBtn = document.createElement('button');
      completeBtn.textContent = '✓';
      completeBtn.onclick = () => {
        todo.completed = !todo.completed;
        render();
      };
      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = '✗';
      deleteBtn.onclick = () => {
        todos.splice(idx, 1);
        render();
      };
      li.appendChild(span);
      li.appendChild(completeBtn);
      li.appendChild(deleteBtn);
      list.appendChild(li);
    });
  }

  const todos = [];

  addBtn.onclick = () => {
    const text = input.value.trim();
    if (text) {
      todos.push({ text, completed: false });
      input.value = '';
      render();
    }
  };

  render();
});
