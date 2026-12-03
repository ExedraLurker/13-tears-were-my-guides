let selectedRole = null;
let selectedElement = null;
let currentTab = 'girls';

// ONLY Portraits are preloaded at site launch
const preloadedPortraits = [
    {
        name: "The Savior's Apostle",
        tier: "S",
        image: "portraits/atk-1.webp",
        description: ""
    },
    {
        name: "A Dream of a Little Mermaid",
        tier: "S",
        image: "portraits/dmg-1.webp",
        description: ""
    },
    {
        name: "For Hope That Lies Ahead",
        tier: "S",
        image: "portraits/spd-1.webp",
        description: ""
    },
    {
        name: "Proof of Friends Again",
        tier: "S",
        image: "portraits/spd-2.webp",
        description: ""
    },
    {
        name: "Orbit of SORA",
        tier: "S",
        image: "portraits/spd-3.webp",
        description: ""
    },
    {
        name: "WEAK",
        tier: "A",
        image: "portraits/weak-1.webp",
        description: ""
    },
    {
        name: "RATE",
        tier: "A",
        image: "portraits/rate-1.webp",
        description: ""
    }
];

window.sitePortraitsData = preloadedPortraits;

// Renders the Portrait Tier List tab
function renderGlobalPortraitsTab() {
    const displayPanel = document.getElementById('displayPanel');
    const tiers = ["S", "A", "B", "C", "D", "E", "F"];
    
    let html = `
        <div class="tierlist-container">
            <h2 style="color: #ffb7c5; margin-bottom: 20px;">🖼 Portrait Tier List Archive</h2>
            <div class="tierlist-wrapper">
    `;
    
    tiers.forEach(tierName => {
        const tierPortraits = preloadedPortraits.filter(p => p.tier === tierName);
        
        html += `
            <div class="tier-row">
                <div class="tier-label label-${tierName.toLowerCase()}">${tierName}</div>
                <div class="tier-items">
        `;
        
        if (tierPortraits.length === 0) {
            html += `<div class="empty-tier-text">No portraits assigned to this tier yet</div>`;
        } else {
            tierPortraits.forEach(p => {
                if (p.image) {
                    html += `
                        <div class="tier-image-card">
                            <img src="${p.image}" alt="${p.name} portrait" loading="lazy">
                            <span>${p.name}</span>
                            <div class="tier-image-explanation">${p.description || ""}</div>
                        </div>
                    `;
                } else {
                    html += `
                        <div class="tier-item-card">
                            <div class="item-title">${p.name}</div>
                            <div class="item-meta">Best on: <span class="char-highlight">${p.character}</span></div>
                            <div class="item-desc">${p.effect}</div>
                        </div>
                    `;
                }
            });
        }
        
        html += `
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
    `;
    
    displayPanel.innerHTML = html;
}

// Magical Girls list: 'id' must match the filename inside your 'guides/' folder!
const magicalGirlsDatabase = [
    { id: "homura-ribbon", name: "Ribbon Homura", role: "Attacker", element: "Void", img: "support_kioku/Ribbon-Kioku-Support.webp" },
    { id: "sumire-yoake", name: "Corbeau", role: "Debuffer", element: "Void", img: "https://placeholder.com" },
    { id: "sayaka-miki", name: "Sayaka Miki", role: "Defender", element: "Aqua", img: "https://placeholder.com" },
    { id: "mami-tomoe", name: "Mami Tomoe", role: "Buffer", element: "Forest", img: "https://placeholder.com" },
    { id: "kyoko-sakura", name: "Kyoko Sakura", role: "Breaker", element: "Fire", img: "https://placeholder.com" }
];

function switchTab(element, tabName) {
    currentTab = tabName;
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    
    selectedRole = null;
    selectedElement = null;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('selected'));
    
    const filterPanel = document.getElementById('filterPanel');
    const displayPanel = document.getElementById('displayPanel');
    
    if (currentTab === 'girls') {
        filterPanel.style.display = 'block';
        displayPanel.innerHTML = `<div class="placeholder-text"><h2>Please select options above...</h2><p>Choose a Role and an Element to see the Magical Girls list!</p></div>`;
    } else {
        filterPanel.style.display = 'none';
        
        if (currentTab === 'portraits') {
            renderGlobalPortraitsTab();
        } else {
            const title = tabName.charAt(0).toUpperCase() + tabName.slice(1);
            displayPanel.innerHTML = `<div class="placeholder-text"><h2>${title} Section Coming Soon!</h2></div>`;
        }
    }
}

function selectRole(element, roleName) {
    document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('selected'));
    element.classList.add('selected');
    selectedRole = roleName;
    updateDisplay();
}

function selectElement(element, elementName) {
    document.querySelectorAll('.element-btn').forEach(b => b.classList.remove('selected'));
    element.classList.add('selected');
    selectedElement = elementName;
    updateDisplay();
}

function updateDisplay() {
    if (currentTab !== 'girls') return;
    const displayPanel = document.getElementById('displayPanel');
    
    if (!selectedRole || !selectedElement) return;

    const results = magicalGirlsDatabase.filter(girl => girl.role === selectedRole && girl.element === selectedElement);

    if (results.length === 0) {
        displayPanel.innerHTML = `<div class="placeholder-text"><h2>No Matching Magical Girls Found</h2><p>Try matching <b>Attacker + Void</b> (Homura)!</p></div>`;
        return;
    }

    displayPanel.innerHTML = `<div class="grid-layout"></div>`;
    const grid = displayPanel.querySelector('.grid-layout');

    results.forEach(girl => {
        const card = document.createElement('div');
        card.className = 'character-card';
        card.style.cursor = 'pointer';
        card.innerHTML = `
            <img src="${girl.img}" alt="${girl.name}" loading="lazy">
            <h4>${girl.name}</h4>
            <span class="badge">${girl.element} | ${girl.role}</span>
        `;
        
        card.onclick = () => {
            window.location.href = `character.html?girl=${girl.id}`;
        };
        
        grid.appendChild(card);
    });
}

const pageBackgrounds = Array.from({ length: 10 }, (_, index) => `randombg/random${index + 1}.jpg`);
const backgroundDatabaseName = 'exedra-guide-settings';
const backgroundStoreName = 'preferences';
const customBackgroundKey = 'custom-background';
let currentBackgroundObjectUrl = null;
let pageBackgroundPositionX = 50;

function openBackgroundDatabase() {
    return new Promise((resolve, reject) => {
        if (!window.indexedDB) {
            reject(new Error('IndexedDB is unavailable in this browser.'));
            return;
        }

        const request = window.indexedDB.open(backgroundDatabaseName, 1);
        request.onupgradeneeded = () => {
            const database = request.result;
            if (!database.objectStoreNames.contains(backgroundStoreName)) {
                database.createObjectStore(backgroundStoreName);
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('Could not open browser storage.'));
        request.onblocked = () => reject(new Error('Browser storage is blocked by another page.'));
    });
}

function readCustomBackground() {
    return openBackgroundDatabase().then(database => new Promise((resolve, reject) => {
        const transaction = database.transaction(backgroundStoreName, 'readonly');
        const request = transaction.objectStore(backgroundStoreName).get(customBackgroundKey);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error || new Error('Could not read the saved background.'));
        transaction.oncomplete = () => database.close();
        transaction.onerror = () => {
            database.close();
            reject(transaction.error || new Error('Could not read the saved background.'));
        };
        transaction.onabort = () => {
            database.close();
            reject(transaction.error || new Error('Reading the saved background was cancelled.'));
        };
    }));
}

function saveCustomBackground(backgroundBlob) {
    return openBackgroundDatabase().then(database => new Promise((resolve, reject) => {
        const transaction = database.transaction(backgroundStoreName, 'readwrite');
        if (backgroundBlob) {
            transaction.objectStore(backgroundStoreName).put(backgroundBlob, customBackgroundKey);
        } else {
            transaction.objectStore(backgroundStoreName).delete(customBackgroundKey);
        }
        transaction.oncomplete = () => {
            database.close();
            resolve();
        };
        transaction.onerror = () => {
            database.close();
            reject(transaction.error || new Error('Could not save the background.'));
        };
        transaction.onabort = () => {
            database.close();
            reject(transaction.error || new Error('Saving the background was cancelled.'));
        };
    }));
}

function setPageBackground(source, isObjectUrl) {
    if (currentBackgroundObjectUrl) {
        URL.revokeObjectURL(currentBackgroundObjectUrl);
    }

    const backgroundElement = document.getElementById('pageBgImage');
    if (!backgroundElement) {
        throw new Error('The main page background layer is missing.');
    }

    currentBackgroundObjectUrl = isObjectUrl ? source : null;
    pageBackgroundPositionX = 50;
    backgroundElement.style.backgroundImage =
        `linear-gradient(rgba(13, 15, 20, 0.42), rgba(13, 15, 20, 0.42)), url("${source}")`;
    backgroundElement.style.backgroundPosition = `${pageBackgroundPositionX}% 50%`;
}

function useRandomPageBackground() {
    const index = Math.floor(Math.random() * pageBackgrounds.length);
    setPageBackground(pageBackgrounds[index], false);
}

function initializeBackgroundPicker() {
    const backgroundInput = document.getElementById('customBackgroundInput');
    const randomBackgroundButton = document.getElementById('useRandomBackground');
    const status = document.getElementById('backgroundPickerStatus');
    if (!backgroundInput || !randomBackgroundButton || !status) return;

    let backgroundSelectionChanged = false;
    useRandomPageBackground();
    status.textContent = 'A random background is active.';

    backgroundInput.addEventListener('change', async () => {
        const file = backgroundInput.files && backgroundInput.files[0];
        if (!file) return;
        backgroundSelectionChanged = true;
        if (!file.type.startsWith('image/')) {
            status.textContent = 'Please choose a valid image file.';
            backgroundInput.value = '';
            return;
        }

        status.textContent = 'Saving your background in this browser...';
        try {
            await saveCustomBackground(file);
            setPageBackground(URL.createObjectURL(file), true);
            status.textContent = 'Your background is saved in this browser.';
        } catch (error) {
            console.error('Could not save the custom background:', error);
            status.textContent = 'Could not save the image here. Check browser storage and try again.';
        }
        backgroundInput.value = '';
    });

    randomBackgroundButton.addEventListener('click', async () => {
        backgroundSelectionChanged = true;
        status.textContent = 'Switching to a random background...';
        try {
            await saveCustomBackground(null);
            useRandomPageBackground();
            status.textContent = 'A random background is active.';
        } catch (error) {
            console.error('Could not clear the saved custom background:', error);
            status.textContent = 'Could not remove the saved image from this browser.';
        }
    });

    readCustomBackground().then(savedBackground => {
        if (!backgroundSelectionChanged && savedBackground instanceof Blob && savedBackground.type.startsWith('image/')) {
            setPageBackground(URL.createObjectURL(savedBackground), true);
            status.textContent = 'Your saved background is active.';
        }
    }).catch(error => {
        console.error('Could not load the saved custom background:', error);
        status.textContent = 'A random background is active; the saved image could not be loaded.';
    });
}

function initializeBackgroundPanning() {
    let startX = 0;

    document.addEventListener('touchstart', event => {
        if (event.touches.length === 1) {
            startX = event.touches[0].clientX;
            if (startX < 25 || startX > window.innerWidth - 25) {
                event.preventDefault();
            }
        }
    }, { passive: false });

    document.addEventListener('touchmove', event => {
        if (window.innerWidth <= 900 && event.touches.length === 1) {
            const currentX = event.touches[0].clientX;
            const deltaX = startX - currentX;
            startX = currentX;

            pageBackgroundPositionX = Math.max(
                0,
                Math.min(100, pageBackgroundPositionX + (deltaX / window.innerWidth) * 100)
            );
            const backgroundElement = document.getElementById('pageBgImage');
            if (!backgroundElement) {
                throw new Error('The main page background layer is missing.');
            }
            backgroundElement.style.backgroundPosition = `${pageBackgroundPositionX}% 50%`;
        }
    }, { passive: true });
}

initializeBackgroundPicker();
initializeBackgroundPanning();
