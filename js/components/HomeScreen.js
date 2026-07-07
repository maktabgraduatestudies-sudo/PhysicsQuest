/**
 * Homepage — hero animation, topics, difficulty stages, and start button.
 */
function renderHomeScreen(container, { onStart }) {
  const topicCards = TOPICS.map(
    (t) => `
      <div class="home-topic-chip home-topic-chip--${t.id}">
        <span class="home-topic-icon" aria-hidden="true">${t.icon}</span>
        <span class="home-topic-name">${t.label}</span>
      </div>
    `
  ).join("");

  const difficultyStages = DIFFICULTIES.map(
    (d, i) => `
      <div class="home-stage home-stage--${d.id}">
        <div class="home-stage-marker">${i + 1}</div>
        <span class="home-stage-icon" aria-hidden="true">${d.icon}</span>
        <span class="home-stage-label">${d.label}</span>
        <span class="home-stage-desc">${d.description}</span>
      </div>
      ${i < DIFFICULTIES.length - 1 ? '<div class="home-stage-connector" aria-hidden="true"></div>' : ""}
    `
  ).join("");

  container.innerHTML = `
    <section class="screen home-screen">
      <div class="screen-content home-content">
        <h1 class="title">Welcome to PhysicsQuest</h1>

        <div class="home-hero" aria-hidden="true">
          <svg viewBox="0 0 140 56" class="home-hero-svg">
            <defs>
              <radialGradient id="home-nucleus" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#0ea5e9"/>
              </radialGradient>
            </defs>
            <g class="home-atom" transform="translate(70, 28)">
              <circle r="8" fill="url(#home-nucleus)"/>
              <ellipse cx="0" cy="0" rx="28" ry="12" fill="none" stroke="#38bdf8" stroke-width="1.5" opacity="0.55"/>
              <g class="home-electron-orbit">
                <circle cx="28" cy="0" r="4" fill="#a78bfa"/>
              </g>
            </g>
          </svg>
        </div>

        <p class="description">
          Master physics through fun quizzes! Pick a difficulty, choose your topics,
          and test your knowledge one question at a time.
        </p>

        <div class="home-section">
          <h2 class="home-section-title">Quiz Topics</h2>
          <div class="home-topics-grid">
            ${topicCards}
          </div>
        </div>

        <div class="home-section">
          <h2 class="home-section-title">Difficulty Levels</h2>
          <div class="home-difficulty-stages">
            ${difficultyStages}
          </div>
        </div>

        <button type="button" class="btn btn-primary home-start-btn" id="start-btn">
          Start Quiz
        </button>
      </div>
    </section>
  `;

  container.querySelector("#start-btn").addEventListener("click", onStart);
}
