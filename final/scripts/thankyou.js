import { initNavigation } from "./navigation.js";

initNavigation();

const summaryEl = document.querySelector("#submission-summary");

if (summaryEl) {
  const params = new URLSearchParams(window.location.search);
  const spotName = params.get("spotName") || "Not provided";
  const neighborhood = params.get("neighborhood") || "Not provided";
  const wifiNotes = params.get("wifiNotes") || "Not provided";
  const bestTime = params.get("bestTime") || "Not provided";
  const notes = params.get("notes") || "Not provided";

  summaryEl.innerHTML = `
    <dl>
      <dt><strong>Cafe or Workspace Name</strong></dt>
      <dd>${spotName}</dd>
      <dt><strong>Neighborhood</strong></dt>
      <dd>${neighborhood}</dd>
      <dt><strong>Wi-Fi &amp; Power Notes</strong></dt>
      <dd>${wifiNotes}</dd>
      <dt><strong>Best Time to Study</strong></dt>
      <dd>${bestTime}</dd>
      <dt><strong>Recommendation Notes</strong></dt>
      <dd>${notes}</dd>
    </dl>
  `;
}