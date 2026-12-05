import { initNavigation } from "./navigation.js";

initNavigation();

const STORAGE_KEY = "kampalaStudyDirectoryState";

const gridEl = document.querySelector("#spots-grid");
const countEl = document.querySelector("#results-count");
const neighborhoodEl = document.querySelector("#neighborhood-filter");
const noiseEl = document.querySelector("#noise-filter");
const searchEl = document.querySelector("#search-input");
const resetBtn = document.querySelector("#reset-filters");

const modal = document.querySelector("#spot-modal");
const modalTitle = document.querySelector("#modal-title");
const modalContent = document.querySelector("#modal-content");
const closeModalBtn = document.querySelector("#close-modal");

let allSpots = [];

function getSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { neighborhood: "all", noise: "all", search: "", savedIds: [] };
    }
    const parsed = JSON.parse(raw);
    return {
      neighborhood: parsed.neighborhood || "all",
      noise: parsed.noise || "all",
      search: parsed.search || "",
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : []
    };
  } catch {
    return { neighborhood: "all", noise: "all", search: "", savedIds: [] };
  }
}

let state = getSavedState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function toggleSavedSpot(spotId) {
  if (state.savedIds.includes(spotId)) {
    state.savedIds = state.savedIds.filter((id) => id !== spotId);
  } else {
    state.savedIds.push(spotId);
  }
  saveState();
  applyFilters();
}

function openSpotModal(spot) {
  if (!modal || !modalTitle || !modalContent) return;
  modalTitle.textContent = spot.name;
  modalContent.innerHTML = `
    <p><strong>Neighborhood:</strong> ${spot.neighborhood}</p>
    <p><strong>Wi-Fi:</strong> ${spot.wifi}</p>
    <p><strong>Power Outlets:</strong> ${spot.power}</p>
    <p><strong>Seating:</strong> ${spot.seating}</p>
    <p><strong>Noise Level:</strong> ${spot.noise}</p>
    <p><strong>Hours:</strong> ${spot.hours}</p>
    <p>${spot.summary}</p>
  `;
  modal.showModal();
}

if (closeModalBtn && modal) {
  closeModalBtn.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
}

function renderSpots(filteredSpots) {
  if (!gridEl) return;
  if (countEl) {
    countEl.textContent = String(filteredSpots.length);
  }

  if (filteredSpots.length === 0) {
    gridEl.innerHTML = `<p>No study spots match those filters. Try resetting your filters.</p>`;
    return;
  }

  gridEl.innerHTML = filteredSpots
    .map((spot) => {
      const isSaved = state.savedIds.includes(spot.id);
      return `
        <article class="spot-card">
          <img src="${spot.image}" alt="${spot.name} in ${spot.neighborhood}" width="600" height="400" loading="lazy">
          <div class="spot-body">
            <h3>${spot.name}</h3>
            <ul class="spot-meta">
              <li><strong>Neighborhood:</strong> ${spot.neighborhood}</li>
              <li><strong>Wi-Fi:</strong> ${spot.wifi}</li>
              <li><strong>Noise:</strong> ${spot.noise}</li>
              <li><strong>Hours:</strong> ${spot.hours}</li>
            </ul>
            <p class="spot-summary">${spot.summary}</p>
            <div class="card-actions">
              <button class="btn detail-btn" type="button" data-id="${spot.id}">Details</button>
              <button class="btn btn-secondary save-btn" type="button" data-id="${spot.id}" aria-pressed="${String(isSaved)}">
                ${isSaved ? "Saved" : "Save Spot"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  gridEl.querySelectorAll(".detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const spot = allSpots.find((item) => item.id === btn.dataset.id);
      if (spot) openSpotModal(spot);
    });
  });

  gridEl.querySelectorAll(".save-btn").forEach((btn) => {
    btn.addEventListener("click", () => toggleSavedSpot(btn.dataset.id));
  });
}

function applyFilters() {
  const term = state.search.trim().toLowerCase();

  const filtered = allSpots.filter((spot) => {
    const matchesNeighborhood =
      state.neighborhood === "all" || spot.neighborhood === state.neighborhood;
    const matchesNoise = state.noise === "all" || spot.noise === state.noise;
    const matchesSearch =
      term === "" ||
      spot.name.toLowerCase().includes(term) ||
      spot.neighborhood.toLowerCase().includes(term) ||
      spot.seating.toLowerCase().includes(term) ||
      spot.wifi.toLowerCase().includes(term);

    return matchesNeighborhood && matchesNoise && matchesSearch;
  });

  renderSpots(filtered);
}

function syncControlsFromState() {
  if (neighborhoodEl) neighborhoodEl.value = state.neighborhood;
  if (noiseEl) noiseEl.value = state.noise;
  if (searchEl) searchEl.value = state.search;
}

if (neighborhoodEl) {
  neighborhoodEl.addEventListener("change", () => {
    state.neighborhood = neighborhoodEl.value;
    saveState();
    applyFilters();
  });
}

if (noiseEl) {
  noiseEl.addEventListener("change", () => {
    state.noise = noiseEl.value;
    saveState();
    applyFilters();
  });
}

if (searchEl) {
  searchEl.addEventListener("input", () => {
    state.search = searchEl.value;
    saveState();
    applyFilters();
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    state.neighborhood = "all";
    state.noise = "all";
    state.search = "";
    syncControlsFromState();
    saveState();
    applyFilters();
  });
}

async function loadDirectory() {
  try {
    const response = await fetch("data/spots.json");
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    allSpots = await response.json();
    syncControlsFromState();
    applyFilters();
  } catch (error) {
    if (gridEl) {
      gridEl.innerHTML = `<p>Could not load spots directory data. Please refresh and try again.</p>`;
    }
    console.error("Failed to load spots directory:", error);
  }
}

loadDirectory();