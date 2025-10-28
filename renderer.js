const form = document.getElementById('tab-form');
const tabNameInput = document.getElementById('tab-name');
const tabUrlInput = document.getElementById('tab-url');
const tabBar = document.getElementById('tab-bar');
const tabContent = document.getElementById('tab-content');
const emptyState = document.getElementById('empty-state');

let activeTabId = null;
let tabCounter = 0;
const tabs = new Map();

function createTabButton(tabId, title) {
  const button = document.createElement('button');
  button.className = 'tab-button';
  button.dataset.tabId = tabId;

  const label = document.createElement('span');
  label.textContent = title;
  button.appendChild(label);

  const closeButton = document.createElement('button');
  closeButton.className = 'close-button';
  closeButton.type = 'button';
  closeButton.textContent = '×';
  closeButton.title = 'Fechar aba';
  closeButton.addEventListener('click', (event) => {
    event.stopPropagation();
    removeTab(tabId);
  });

  button.appendChild(closeButton);

  button.addEventListener('click', () => setActiveTab(tabId));

  return button;
}

function createWebview(tabId, url) {
  const webview = document.createElement('webview');
  webview.src = url;
  const partition = `persist:tab-${tabId}`;
  webview.partition = partition;
  webview.allowpopups = true;
  webview.addEventListener('did-fail-load', () => {
    webview.classList.remove('loading');
  });
  webview.addEventListener('did-stop-loading', () => {
    webview.classList.remove('loading');
  });

  if (window.electronAPI && typeof window.electronAPI.registerDownloadPartition === 'function') {
    window.electronAPI.registerDownloadPartition(partition);
  }

  return webview;
}

function setActiveTab(tabId) {
  if (activeTabId === tabId) {
    return;
  }

  activeTabId = tabId;

  tabBar.querySelectorAll('.tab-button').forEach((button) => {
    button.classList.toggle('active', button.dataset.tabId === tabId);
  });

  tabContent.querySelectorAll('webview').forEach((view) => {
    view.classList.toggle('active', view.dataset.tabId === tabId);
  });
}

function removeTab(tabId) {
  const tabData = tabs.get(tabId);
  if (!tabData) {
    return;
  }

  tabs.delete(tabId);
  tabData.button.remove();
  tabData.webview.remove();

  if (tabs.size === 0) {
    activeTabId = null;
    emptyState.style.display = 'block';
    return;
  }

  if (activeTabId === tabId) {
    const firstRemaining = tabs.keys().next().value;
    setActiveTab(firstRemaining);
  }
}

function updateEmptyState() {
  if (tabs.size > 0) {
    emptyState.style.display = 'none';
  } else {
    emptyState.style.display = 'block';
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = tabNameInput.value.trim();
  const url = tabUrlInput.value.trim();

  if (!name || !url) {
    return;
  }

  tabCounter += 1;
  const tabId = `tab-${tabCounter}`;

  const button = createTabButton(tabId, name);
  tabBar.appendChild(button);

  const webview = createWebview(tabId, url);
  webview.dataset.tabId = tabId;
  tabContent.appendChild(webview);

  tabs.set(tabId, { button, webview });
  updateEmptyState();
  setActiveTab(tabId);

  form.reset();
  tabNameInput.focus();
});

updateEmptyState();
