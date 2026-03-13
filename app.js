const input = document.getElementById('itemInput');
const addButton = document.getElementById('addButton');
const shoppingList = document.getElementById('shoppingList');

const STORAGE_KEY = 'shopping-list-items';
let items = loadItems();

renderItems();

addButton.addEventListener('click', addItem);
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addItem();
  }
});

function addItem() {
  const name = input.value.trim();

  if (!name) {
    input.focus();
    return;
  }

  items.push({
    id: Date.now().toString(),
    name,
    done: false,
  });

  input.value = '';
  saveItems();
  renderItems();
  input.focus();
}

function toggleItem(itemId) {
  items = items.map((item) => {
    if (item.id === itemId) {
      return { ...item, done: !item.done };
    }

    return item;
  });

  saveItems();
  renderItems();
}

function removeItem(itemId) {
  items = items.filter((item) => item.id !== itemId);
  saveItems();
  renderItems();
}

function renderItems() {
  shoppingList.innerHTML = '';

  items.forEach((item) => {
    const listItem = document.createElement('li');
    listItem.className = `shopping-item${item.done ? ' done' : ''}`;

    const name = document.createElement('p');
    name.className = 'item-name';
    name.textContent = item.name;

    const actions = document.createElement('div');
    actions.className = 'item-actions';

    const toggleButton = document.createElement('button');
    toggleButton.className = 'toggle-btn';
    toggleButton.type = 'button';
    toggleButton.textContent = item.done ? 'Desfazer' : 'Comprado';
    toggleButton.addEventListener('click', () => toggleItem(item.id));

    const removeButton = document.createElement('button');
    removeButton.className = 'remove-btn';
    removeButton.type = 'button';
    removeButton.textContent = 'Remover';
    removeButton.addEventListener('click', () => removeItem(item.id));

    actions.append(toggleButton, removeButton);
    listItem.append(name, actions);
    shoppingList.appendChild(listItem);
  });
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function loadItems() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return [];
  }

  try {
    return JSON.parse(saved);
  } catch {
    return [];
  }
}
