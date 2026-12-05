import { initNavigation } from "./navigation.js";

initNavigation();

const HOME_LAST_SPOT_KEY = "kampalaStudyLastFeaturedSpot";

const featuredContainer = document.querySelector("#featured-spots");
const modal = document.querySelector("#spot-modal");
const modalTitle = document.querySelector("#modal-title");
const modalContent = document.querySelector("#modal-content");
const closeModalBtn = document.querySelector("#close-modal");

function saveLastViewedSpot(spotId) {
  try {
    localStorage.setItem(HOME_LAST_SPOT_KEY, spotId);
    return localStorage.getItem(HOME_LAST_SPOT_KEY);
  } catch {
    return null;
  }
}

function openSpotModal(spot) {
  if (!modal || !modalTitle || !modalContent) return;
  saveLastViewedSpot(spot.id);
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

function renderFeaturedSpots(spots) {
  if (!featuredContainer) return;
  const featured = spots.filter((spot) => spot.featured);

  featuredContainer.innerHTML = featured
    .map(
      (spot) => `
      <article class="spot-card">
        <img src="${spot.image}" alt="${spot.name} in ${spot.neighborhood}" width="600" height="400" loading="lazy">
        <div class="spot-body">
          <h3>${spot.name}</h3>
          <ul class="spot-meta">
            <li><strong>Neighborhood:</strong> ${spot.neighborhood}</li>
            <li><strong>Wi-Fi:</strong> ${spot.wifi}</li>
            <li><strong>Seating:</strong> ${spot.seating}</li>
            <li><strong>Hours:</strong> ${spot.hours}</li>
          </ul>
          <p class="spot-summary">${spot.summary}</p>
          <div class="card-actions">
            <button class="btn detail-btn" type="button" data-id="${spot.id}">Details</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  featuredContainer.querySelectorAll(".detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = featured.find((item) => item.id === btn.dataset.id);
      if (selected) openSpotModal(selected);
    });
  });
}

async function loadFeaturedSpots() {
  try {
    const response = await fetch("data/spots.json");
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    const spots = await response.json();
    renderFeaturedSpots(spots);
  } catch (error) {
    if (featuredContainer) {
      featuredContainer.innerHTML = `<p>Unable to load featured spots right now. Please try again later.</p>`;
    }
    console.error("Failed to load featured spots:", error);
  }
}

loadFeaturedSpots();