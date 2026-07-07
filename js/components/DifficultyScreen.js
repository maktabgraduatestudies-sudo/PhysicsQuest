/**
 * Difficulty selection component — Easy, Medium, Hard.
 */
const DIFFICULTIES = [
  { id: "easy", label: "Easy", description: "Fundamental concepts and units", icon: "🌱" },
  { id: "medium", label: "Medium", description: "Formulas and applied problems", icon: "🔬" },
  { id: "hard", label: "Hard", description: "Challenging calculations and theory", icon: "🚀" },
];

function renderDifficultyScreen(container, { onSelect, onBack }) {
  const cards = DIFFICULTIES.map(
    (d) => `
      <button type="button" class="difficulty-card" data-difficulty="${d.id}">
        <span class="difficulty-icon" aria-hidden="true">${d.icon}</span>
        <span class="difficulty-label">${d.label}</span>
        <span class="difficulty-desc">${d.description}</span>
      </button>
    `
  ).join("");

  container.innerHTML = `
    <section class="screen difficulty-screen">
      <div class="screen-content">
        <h2 class="screen-title">Choose Difficulty</h2>
        <p class="screen-subtitle">Pick a level that matches your confidence.</p>
        <div class="difficulty-grid" role="group" aria-label="Difficulty selection">
          ${cards}
        </div>
        <button type="button" class="btn btn-secondary" id="back-btn">Back</button>
      </div>
    </section>
  `;

  container.querySelectorAll(".difficulty-card").forEach((card) => {
    card.addEventListener("click", () => onSelect(card.dataset.difficulty));
  });

  container.querySelector("#back-btn").addEventListener("click", onBack);
}
