function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
}

function saveSettings() {
    const canteenData = {
        name: document.getElementById('edit-name').value,
        location: document.getElementById('edit-loc').value,
        hours: document.getElementById('edit-hours').value
    };
    localStorage.setItem('canteenSettings', JSON.stringify(canteenData));
    updateWelcomeHeading(canteenData.name);
    alert("Settings Saved!");
    showScreen('home-screen');
}

function loadSettings() {
    const saved = localStorage.getItem('canteenSettings');
    if (saved) {
        const data = JSON.parse(saved);
        document.getElementById('edit-name').value = data.name || "";
        document.getElementById('edit-loc').value = data.location || "";
        document.getElementById('edit-hours').value = data.hours || "";
        updateWelcomeHeading(data.name);
    }
}

function updateWelcomeHeading(name) {
    const welcomeEl = document.getElementById('welcome-text');
    welcomeEl.innerText = name ? `Welcome to ${name}` : "Welcome, Students";
}

const defaultMenu = [
    { id: 1, name: "Spaghetti", price: "₱45" },
    { id: 2, name: "Egg Sandwich", price: "₱25" }
];

function loadMenu() {
    let menuData = localStorage.getItem('canteenMenu');
    if (!menuData) {
        localStorage.setItem('canteenMenu', JSON.stringify(defaultMenu));
        menuData = JSON.stringify(defaultMenu);
    }
    renderMenu(JSON.parse(menuData));
}

function renderMenu(items) {
    const container = document.getElementById('menu-list');
    container.innerHTML = "";
    if (items.length === 0) {
        container.innerHTML = `<div class="badge" style="width:80%; margin:20px 0;">NO MENU YET</div>`;
        return;
    }
    items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = "menu-item";
        itemDiv.innerHTML = `
            <span>${item.name} — ${item.price}</span>
            <span class="delete-x" onclick="deleteItem(${item.id})">×</span>
        `;
        container.appendChild(itemDiv);
    });
}

function deleteItem(id) {
    let items = JSON.parse(localStorage.getItem('canteenMenu'));
    items = items.filter(i => i.id !== id);
    localStorage.setItem('canteenMenu', JSON.stringify(items));
    renderMenu(items);
}

window.onload = () => {
    loadSettings();
    loadMenu();
};