const input = document.getElementById('itemInput');
const addButton = document.getElementById('addButton');
const shoppingList = document.getElementById('shoppingList');
const feedbackMessage = document.getElementById('feedbackMessage');
const feedbackText = document.getElementById('feedbackText');

const STORAGE_KEY = 'shopping-list-items';
let items = loadItems();
let feedbackTimeoutId;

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
  const removedItem = items.find((item) => item.id === itemId);
  items = items.filter((item) => item.id !== itemId);
  saveItems();
  renderItems();

  if (removedItem) {
    showFeedback(`O item "${removedItem.name}" foi removido da lista.`);
  }
}

function renderItems() {
  shoppingList.innerHTML = '';

  items.forEach((item) => {
    const listItem = document.createElement('li');
    listItem.className = `shopping-item${item.done ? ' done' : ''}`;

    const itemMain = document.createElement('div');
    itemMain.className = 'item-main';

    const checkbox = document.createElement('input');
    checkbox.className = 'item-checkbox';
    checkbox.type = 'checkbox';
    checkbox.checked = item.done;
    checkbox.setAttribute('aria-label', `Marcar ${item.name} como comprado`);
    checkbox.addEventListener('change', () => toggleItem(item.id));

    const name = document.createElement('p');
    name.className = 'item-name';
    name.textContent = item.name;

    const removeButton = document.createElement('button');
    removeButton.className = 'remove-btn';
    removeButton.type = 'button';
    removeButton.setAttribute('aria-label', `Remover ${item.name}`);
    removeButton.innerHTML = '<img class="remove-icon" src="img/Frame.png" alt="" aria-hidden="true">';
    removeButton.addEventListener('click', () => removeItem(item.id));

    itemMain.append(checkbox, name);
    listItem.append(itemMain, removeButton);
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

function showFeedback(message) {
  feedbackText.textContent = message;
  feedbackMessage.classList.add('show');

  clearTimeout(feedbackTimeoutId);
  feedbackTimeoutId = setTimeout(() => {
    feedbackMessage.classList.remove('show');
    feedbackText.textContent = '';
  }, 2500);
}
