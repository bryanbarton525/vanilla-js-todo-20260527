const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

function createTodoElement(text) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text;

  const completeBtn = document.createElement('button');
  completeBtn.textContent = '✓';
  completeBtn.onclick = () => li.classList.toggle('completed');

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '✕';
  deleteBtn.onclick = () => todoList.removeChild(li);

  li.appendChild(span);
  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);
  return li;
}

addBtn.onclick = () => {
  const text = todoInput.value.trim();
  if (!text) return;
  todoList.appendChild(createTodoElement(text));
  todoInput.value = '';
};
