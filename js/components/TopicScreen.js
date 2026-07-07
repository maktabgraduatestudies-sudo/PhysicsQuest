/**
 * Topic selection component — choose one or more physics topics.
 */
const TOPICS = [
  { id: "motion", label: "Motion", description: "Speed, velocity, and movement", icon: "🏃" },
  { id: "forces", label: "Forces", description: "Push, pull, and Newton's laws", icon: "💪" },
  { id: "energy", label: "Energy", description: "Work, kinetic, and potential energy", icon: "⚡" },
  { id: "electricity", label: "Electricity", description: "Current, voltage, and circuits", icon: "🔌" },
  { id: "waves", label: "Waves", description: "Sound, light, and wave properties", icon: "〰️" },
];

function renderTopicScreen(container, { difficulty, onStart, onBack }) {
  const cards = TOPICS.map(
    (t) => `
      <label class="topic-card">
        <input type="checkbox" class="topic-checkbox" value="${t.id}" checked>
        <span class="topic-icon" aria-hidden="true">${t.icon}</span>
        <span class="topic-label">${t.label}</span>
        <span class="topic-desc">${t.description}</span>
      </label>
    `
  ).join("");

  container.innerHTML = `
    <section class="screen topic-screen">
      <div class="screen-content">
        <h2 class="screen-title">Choose Topics</h2>
        <p class="screen-subtitle">
          ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} difficulty — select at least one topic.
        </p>

        <div class="topic-actions-row">
          <button type="button" class="btn-link" id="select-all-btn">Select All</button>
          <button type="button" class="btn-link" id="clear-all-btn">Clear All</button>
        </div>

        <div class="topic-grid" role="group" aria-label="Topic selection">
          ${cards}
        </div>

        <p class="validation-msg hidden" id="topic-validation" role="alert">
          Please select at least one topic to continue.
        </p>

        <button type="button" class="btn btn-primary" id="start-quiz-btn">Start Quiz</button>
        <button type="button" class="btn btn-secondary" id="back-btn">Back</button>
      </div>
    </section>
  `;

  const checkboxes = container.querySelectorAll(".topic-checkbox");

  container.querySelector("#select-all-btn").addEventListener("click", () => {
    checkboxes.forEach((cb) => (cb.checked = true));
    container.querySelector("#topic-validation").classList.add("hidden");
  });

  container.querySelector("#clear-all-btn").addEventListener("click", () => {
    checkboxes.forEach((cb) => (cb.checked = false));
  });

  container.querySelector("#start-quiz-btn").addEventListener("click", () => {
    const selected = [...checkboxes].filter((cb) => cb.checked).map((cb) => cb.value);
    if (selected.length === 0) {
      container.querySelector("#topic-validation").classList.remove("hidden");
      return;
    }
    onStart(selected);
  });

  container.querySelector("#back-btn").addEventListener("click", onBack);
}
