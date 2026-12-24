const todoInput = document.querySelector('#todo-input');
const todolistUL = document.querySelector('.todo-list-UL');
todoInput.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  const item = todoInput.value.trim();
  if (!item) return;
  addTodo(item);
  todoInput.value = '';
});
function addTodo(item) {
  const newList = document.createElement('li');
  const task = document.createElement('span');
  task.textContent = item;
  newList.appendChild(task);
  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '✖️';
  deleteBtn.setAttribute('aria-label', 'Delete task');
  newList.appendChild(deleteBtn);
  newList.addEventListener('click', () => newList.classList.toggle('done'));
  deleteBtn.addEventListener('click', (event) => { event.stopPropagation(); newList.remove(); });
  todolistUL.appendChild(newList);
}
