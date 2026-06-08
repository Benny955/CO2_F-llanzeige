// State Variables
let tareStamped = 680;
let weightFull = 1155;
let tareWeight = 730; // Stamped Tara + 50g
let co2Capacity = 425; // Vollgewicht - Leergewicht
let currentWeight = 1155;
let history = [];

// DOM Elements
const weightInput = document.getElementById('weightInput');
const weightSlider = document.getElementById('weightSlider');
const currentWeightHint = document.getElementById('currentWeightHint');
const percentDisplay = document.getElementById('percentDisplay');
const statusBadge = document.getElementById('statusBadge');
const statusText = document.getElementById('statusText');
const liquidLevelGroup = document.getElementById('liquidLevelGroup');
const bubblesContainer = document.getElementById('bubblesContainer');

const presetEmpty = document.getElementById('presetEmpty');
const presetHalf = document.getElementById('presetHalf');
const presetFull = document.getElementById('presetFull');
const presetEmptyLabel = document.getElementById('presetEmptyLabel');
const presetHalfLabel = document.getElementById('presetHalfLabel');
const presetFullLabel = document.getElementById('presetFullLabel');

const configHeader = document.getElementById('configHeader');
const configBody = document.getElementById('configBody');
const configTareStamped = document.getElementById('configTareStamped');
const configFullWeight = document.getElementById('configFullWeight');
const calculatedEmptyLabel = document.getElementById('calculatedEmptyLabel');
const calculatedCapacityLabel = document.getElementById('calculatedCapacityLabel');
const restoreDefaultsBtn = document.getElementById('restoreDefaultsBtn');

const saveLogBtn = document.getElementById('saveLogBtn');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const historyList = document.getElementById('historyList');

const footerTare = document.getElementById('footerTare');
const footerCapacity = document.getElementById('footerCapacity');

// Recalculate derived cylinder weights
function recalculateDerivedValues() {
  tareWeight = tareStamped + 50;
  co2Capacity = weightFull - tareWeight;
  
  if (calculatedEmptyLabel) calculatedEmptyLabel.textContent = tareWeight;
  if (calculatedCapacityLabel) calculatedCapacityLabel.textContent = co2Capacity;
}

// Load configurations and history from Local Storage
function loadFromLocalStorage() {
  const storedTareStamped = localStorage.getItem('co2_tare_stamped');
  const storedFullWeight = localStorage.getItem('co2_full_weight');
  const storedHistory = localStorage.getItem('co2_measurement_history');

  if (storedTareStamped) {
    tareStamped = parseInt(storedTareStamped, 10);
    configTareStamped.value = tareStamped;
  }
  if (storedFullWeight) {
    weightFull = parseInt(storedFullWeight, 10);
    configFullWeight.value = weightFull;
  }
  if (storedHistory) {
    history = JSON.parse(storedHistory);
  }
  
  recalculateDerivedValues();
  updateConfigLimits();
}

// Save config to Local Storage
function saveConfigToLocalStorage() {
  localStorage.setItem('co2_tare_stamped', tareStamped);
  localStorage.setItem('co2_full_weight', weightFull);
}

// Update configuration limits and range sliders
function updateConfigLimits() {
  const fullWeight = weightFull;
  const halfWeight = Math.round(tareWeight + co2Capacity / 2);

  // Update slider bounds
  weightSlider.min = tareWeight;
  weightSlider.max = fullWeight;

  // Make sure number input limits are reasonable
  weightInput.min = Math.round(tareWeight * 0.8);
  weightInput.max = Math.round(fullWeight * 1.2);

  // Update preset labels
  presetEmptyLabel.textContent = `${tareWeight}g`;
  presetHalfLabel.textContent = `${halfWeight}g`;
  presetFullLabel.textContent = `${fullWeight}g`;

  // Update footer text
  footerTare.textContent = tareWeight;
  footerCapacity.textContent = co2Capacity;
}

// Initialize dynamic bubbles
function initBubbles() {
  const bubbleCount = 20;
  bubblesContainer.innerHTML = '';
  
  for (let i = 0; i < bubbleCount; i++) {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('class', 'bubble-particle');
    // Random radius between 1.0px and 2.8px
    circle.setAttribute('r', (Math.random() * 1.8 + 1.0).toFixed(1));
    
    // Horizontal positions between 30px and 110px
    const left = Math.floor(Math.random() * 80) + 30;
    const duration = (Math.random() * 1.5 + 1.5).toFixed(2);
    const delay = (Math.random() * -3).toFixed(2);
    
    circle.style.setProperty('--bubble-left', `${left}px`);
    circle.style.setProperty('--bubble-duration', `${duration}s`);
    circle.style.setProperty('--bubble-delay', `${delay}s`);
    
    bubblesContainer.appendChild(circle);
  }
}

// Main calculation and UI update function
function updateFillLevel(weight) {
  currentWeight = weight;
  currentWeightHint.textContent = `${weight} g`;
  
  // Calculate percentage using the user formula: (Weight - Tare) / Capacity
  const percentageFloat = ((weight - tareWeight) / co2Capacity) * 100;
  const percentageRounded = Math.round(percentageFloat);
  
  // Update Digital display text
  percentDisplay.innerHTML = `${percentageRounded}<span>%</span>`;

  // Determine bounds and style states
  let displayPercent = Math.max(0, Math.min(100, percentageRounded));
  
  // Update SVG Liquid position
  // 100% full -> Y = 90px (high up)
  // 0% full -> Y = 308px (empty bottom)
  const emptyY = 308;
  const fullY = 90;
  const rangeY = emptyY - fullY;
  const currentY = emptyY - (rangeY * (displayPercent / 100));
  
  // Smoothly position the liquid level
  liquidLevelGroup.setAttribute('transform', `translate(0, ${currentY})`);

  // Update bubble bounds
  bubblesContainer.style.setProperty('--bubble-start-y', '300px');
  bubblesContainer.style.setProperty('--bubble-end-y', `${currentY}px`);

  // Hide bubbles if empty
  if (displayPercent <= 2) {
    bubblesContainer.style.opacity = '0';
  } else {
    bubblesContainer.style.opacity = '1';
  }

  // Update Status Badge class and text
  statusBadge.className = 'status-badge';
  
  if (percentageRounded <= 0) {
    statusBadge.classList.add('empty');
    statusText.textContent = 'Leer / Zylinder tauschen';
  } else if (percentageRounded < 15) {
    statusBadge.classList.add('warning');
    statusText.textContent = 'Bald leer';
  } else if (percentageRounded > 105) {
    statusBadge.classList.add('empty'); // uses danger red
    statusText.textContent = 'Überfüllt! Achtung';
  } else if (percentageRounded >= 95) {
    statusBadge.classList.add('full');
    statusText.textContent = 'Vollständig gefüllt';
  } else {
    statusBadge.classList.add('normal');
    statusText.textContent = 'Bereit';
  }

  // Sync inputs
  if (weightInput.value != weight) {
    weightInput.value = weight;
  }
  if (weightSlider.value != weight) {
    weightSlider.value = weight;
  }
}

// Event Listeners for inputs
weightInput.addEventListener('input', (e) => {
  let val = parseInt(e.target.value, 10);
  if (isNaN(val)) val = tareWeight;
  updateFillLevel(val);
});

weightSlider.addEventListener('input', (e) => {
  const val = parseInt(e.target.value, 10);
  updateFillLevel(val);
});

// Preset Buttons Click handlers
presetEmpty.addEventListener('click', () => updateFillLevel(tareWeight));
presetHalf.addEventListener('click', () => updateFillLevel(Math.round(tareWeight + co2Capacity / 2)));
presetFull.addEventListener('click', () => updateFillLevel(tareWeight + co2Capacity));

// Collapsible Config Section
configHeader.addEventListener('click', () => {
  configHeader.classList.toggle('open');
  configBody.classList.toggle('open');
});

// Config Input Handlers
configTareStamped.addEventListener('input', (e) => {
  let val = parseInt(e.target.value, 10);
  if (!isNaN(val) && val >= 300 && val <= 1000) {
    tareStamped = val;
    saveConfigToLocalStorage();
    recalculateDerivedValues();
    updateConfigLimits();
    updateFillLevel(currentWeight);
  }
});

configFullWeight.addEventListener('input', (e) => {
  let val = parseInt(e.target.value, 10);
  if (!isNaN(val) && val >= 500 && val <= 2000) {
    weightFull = val;
    saveConfigToLocalStorage();
    recalculateDerivedValues();
    updateConfigLimits();
    updateFillLevel(currentWeight);
  }
});

// Restore Defaults
restoreDefaultsBtn.addEventListener('click', () => {
  tareStamped = 680;
  weightFull = 1155;
  configTareStamped.value = tareStamped;
  configFullWeight.value = weightFull;
  saveConfigToLocalStorage();
  recalculateDerivedValues();
  updateConfigLimits();
  updateFillLevel(weightFull); // set to full default on reset
});

// History Tracking Logic
function renderHistory() {
  if (history.length === 0) {
    historyList.innerHTML = '<div class="empty-history">Noch keine Messungen gespeichert</div>';
    return;
  }

  historyList.innerHTML = '';
  // Show newest first
  const sortedHistory = [...history].reverse();
  
  sortedHistory.forEach((item, index) => {
    const originalIndex = history.length - 1 - index;
    const div = document.createElement('div');
    div.className = 'history-item';
    
    const dateStr = new Date(item.timestamp).toLocaleString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    div.innerHTML = `
      <div class="history-info">
        <div class="history-date">${dateStr}</div>
        <div class="history-stats">
          <span class="history-weight">${item.weight} g</span>
          <span class="history-date">(Tara: ${item.tare}g, Netto: ${item.capacity}g)</span>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 0.6rem;">
        <span class="history-percent">${item.percent}%</span>
        <button class="delete-item-btn" data-index="${originalIndex}" aria-label="Eintrag löschen">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
        </button>
      </div>
    `;
    historyList.appendChild(div);
  });

  // Attach delete events
  document.querySelectorAll('.delete-item-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(btn.getAttribute('data-index'), 10);
      deleteHistoryItem(idx);
    });
  });
}

function addHistoryItem(weight, percent) {
  const item = {
    timestamp: Date.now(),
    weight: weight,
    percent: percent,
    tare: tareWeight,
    capacity: co2Capacity
  };
  
  history.push(item);
  localStorage.setItem('co2_measurement_history', JSON.stringify(history));
  renderHistory();
}

function deleteHistoryItem(index) {
  history.splice(index, 1);
  localStorage.setItem('co2_measurement_history', JSON.stringify(history));
  renderHistory();
}

clearHistoryBtn.addEventListener('click', () => {
  if (confirm('Möchtest du wirklich den gesamten Verlauf löschen?')) {
    history = [];
    localStorage.removeItem('co2_measurement_history');
    renderHistory();
  }
});

saveLogBtn.addEventListener('click', () => {
  const percentageFloat = ((currentWeight - tareWeight) / co2Capacity) * 100;
  const percentageRounded = Math.round(percentageFloat);
  addHistoryItem(currentWeight, percentageRounded);
});

// Service Worker Registration for Offline PWA support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => console.log('Service Worker registriert.', reg))
      .catch((err) => console.error('Service Worker Fehler:', err));
  });
}

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
  loadFromLocalStorage();
  initBubbles();
  
  // Set default initial state to full weight (tare + capacity)
  const initialWeight = tareWeight + co2Capacity;
  updateFillLevel(initialWeight);
  renderHistory();
});
