const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const saveStatus = document.getElementById('save-status');
const STORAGE_KEY = 'todo-app-items';

let todos = loadTodos();

function loadTodos() {
  try {
    const storedTodos = localStorage.getItem(STORAGE_KEY);
    const parsed = storedTodos ? JSON.parse(storedTodos) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeTodo).filter(Boolean);
  } catch (error) {
    console.error('Unable to load my todos:', error);
    return [];
  }
}

// Converts a stored entry (legacy plain string or { text, done } object)
// into a todo, or returns null for anything that can't be shown, such as
// null, numbers, or objects without usable text.
function normalizeTodo(entry) {
  if (typeof entry === 'string') {
    return entry.trim() ? { text: entry, done: false } : null;
  }
  if (entry && typeof entry === 'object' && typeof entry.text === 'string' && entry.text.trim()) {
    return { text: entry.text, done: entry.done === true };
  }
  return null;
}

// Storage can be full (QuotaExceededError) or blocked (private mode, disabled
// site data). Keep the app working in memory and tell the user instead of
// letting the exception break the click handler.
function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    showSaveError(false);
    return true;
  } catch (error) {
    console.error('Unable to save my todos:', error);
    showSaveError(true);
    return false;
  }
}

function showSaveError(visible) {
  if (!saveStatus) return;
  saveStatus.hidden = !visible;
  saveStatus.textContent = visible
    ? "Couldn't save your todos. Changes will be lost when you close this page."
    : '';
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
