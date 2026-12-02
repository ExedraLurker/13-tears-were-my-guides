let selectedRole = null;
let selectedElement = null;
let currentTab = 'girls';

// ONLY Portraits are preloaded at site launch
const preloadedPortraits = [
    {
        name: "ATK",
        tier: "S",
        image: "portraits/atk-1.png",
        description: ""
    },
    {
        name: "DMG",
        tier: "S",
        image: "portraits/dmg-1.png",
        description: ""
    },
    {
        name: "WEAK",
        tier: "A",
        image: "portraits/weak-1.png",
        description: ""
    },
    {
        name: "RATE",
        tier: "A",
        image: "portraits/rate-1.png",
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
                            <img src="${p.image}" alt="${p.name} portrait">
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
    { id: "homura-ribbon", name: "Ribbon Homura", role: "Attacker", element: "Void", img: "support_kioku/Ribbon-Kioku-Support.png" },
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
            <img src="${girl.img}" alt="${girl.name}">
            <h4>${girl.name}</h4>
            <span class="badge">${girl.element} | ${girl.role}</span>
        `;
        
        card.onclick = () => {
            window.location.href = `character.html?girl=${girl.id}`;
        };
        
        grid.appendChild(card);
    });
}