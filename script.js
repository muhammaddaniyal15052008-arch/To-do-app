const todoInput = document.querySelector('#todo-input');
const todolistUL = document.querySelector('.todo-list-UL');
const deleteBtn = document.getElementById('#delete-btn');

todoInput.addEventListener(
  'keyup', 
  function(event) {
    // Tab to edit
    if (event.key == 'Enter') {
     addtodo(this.value);
      this.value = '';
    } else {
      alert('Enter your task...')
    }
  }
)
const addtodo = (item) => {
  const newList = document.createElement('li');
  newList.innerHTML = `
  ${item}
          <button id="delete-btn">✖️</button>
  `
  newList.addEventListener(
    'click', 
    function() {
      // Tab to edit
      this.classList.toggle('done')
    }
  )
  newList.querySelector('#delete-btn').addEventListener('click', 
    function() {
      // Tab to edit
      newList.remove();
    }
  )
  todolistUL.appendChild(newList);
}

