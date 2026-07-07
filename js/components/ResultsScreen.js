/**
 * Results component — final score and restart option.
 */
function renderResultsScreen(container, { score, total, difficulty, topics = [], onRestart }) {
  const percentage = Math.round((score / total) * 100);
  const topicLabels = topics.map((t) => getTopicLabel(t)).join(", ");

  let message;
  if (percentage === 100) message = "Perfect score! You're a physics star!";
  else if (percentage >= 80) message = "Great job! You really know your physics.";
  else if (percentage >= 60) message = "Good effort! Keep practicing to improve.";
  else if (percentage >= 40) message = "Not bad — review the explanations and try again.";
  else message = "Keep learning! Physics takes practice.";

  container.innerHTML = `
    <section class="screen results-screen">
      <div class="screen-content">
        <div class="results-badge" aria-hidden="true">🏆</div>
        <h2 class="screen-title">Quiz Complete!</h2>
        <p class="results-difficulty">${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} difficulty</p>
        ${topics.length ? `<p class="results-topics">Topics: ${topicLabels}</p>` : ""}

        <div class="score-card">
          <p class="score-label">Your Score</p>
          <p class="score-value">${score} <span class="score-total">/ ${total}</span></p>
          <p class="score-percent">${percentage}%</p>
        </div>

        <p class="results-message">${message}</p>

        <button type="button" class="btn btn-primary" id="restart-btn">
          Play Again
        </button>
      </div>
    </section>
  `;

  container.querySelector("#restart-btn").addEventListener("click", onRestart);
}
