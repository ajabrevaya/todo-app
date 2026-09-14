const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const STORAGE_KEY = 'todo-app-items';

let todos = loadTodos();

function loadTodos() {
  try {
    const storedTodos = localStorage.getItem(STORAGE_KEY);
    const parsed = storedTodos ? JSON.parse(storedTodos) : [];
    return parsed.map((todo) =>
      typeof todo === 'string' ? { text: todo, done: false } : todo
    );
  } catch (error) {
    console.error('Unable to load my todos:', error);
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function renderTodos() {
  list.innerHTML = '';

  todos.forEach((todo, index) => {
    const item = document.createElement('li');
    item.className = 'todo-item';
    item.classList.toggle('done', todo.done);

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.done;
    checkbox.addEventListener('change', () => {
      todo.done = checkbox.checked;
      saveTodos();
      renderTodos();
    });

    const text = document.createElement('span');
    text.textContent = todo.text;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.type = 'button';
    deleteButton.addEventListener('click', () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    item.appendChild(checkbox);
    item.appendChild(text);
    item.appendChild(deleteButton);
    list.appendChild(item);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const value = input.value.trim();
  if (!value) return;

  todos.push({ text: value, done: false });
  saveTodos();
  input.value = '';
  renderTodos();
});

renderTodos();
