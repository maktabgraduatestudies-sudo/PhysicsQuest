/**
 * Quiz component — one question at a time with validation and feedback.
 */
function renderQuizScreen(container, state, handlers) {
  const { questions, currentIndex, score, selectedIndex, showFeedback, difficulty } = state;
  const question = questions[currentIndex];
  const total = questions.length;
  const progress = ((currentIndex + 1) / total) * 100;
  const correctIndex = getCorrectIndex(question);
  const physicsVisual = renderPhysicsVisual(question.visualType);
  const topicLabel = question.topic;

  const optionsHtml = question.options
    .map((option, index) => {
      let className = "option-btn";
      if (selectedIndex === index) className += " selected";
      if (showFeedback) {
        if (index === correctIndex) className += " correct";
        else if (selectedIndex === index) className += " incorrect";
      }

      return `
        <button
          type="button"
          class="${className}"
          data-index="${index}"
          ${showFeedback ? "disabled" : ""}
        >
          <span class="option-letter">${String.fromCharCode(65 + index)}</span>
          <span class="option-text">${option}</span>
        </button>
      `;
    })
    .join("");

  const feedbackHtml = showFeedback
    ? `
      <div class="feedback ${selectedIndex === correctIndex ? "feedback-correct" : "feedback-incorrect"}" role="status">
        <p class="feedback-result">
          ${selectedIndex === correctIndex ? "✓ Correct!" : "✗ Incorrect"}
        </p>
        <p class="feedback-explanation">${question.explanation}</p>
      </div>
    `
    : "";

  const validationHtml =
    !showFeedback && selectedIndex === null
      ? `<p class="validation-msg" id="validation-msg" role="alert">Please select an answer before continuing.</p>`
      : `<p class="validation-msg hidden" id="validation-msg" role="alert">Please select an answer before continuing.</p>`;

  container.innerHTML = `
    <section class="screen quiz-screen">
      <div class="screen-content">
        <header class="quiz-header">
          <span class="quiz-meta">${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} · Question ${currentIndex + 1} of ${total}</span>
          <span class="quiz-score">Score: ${score} / ${total}</span>
        </header>

        <div class="progress-bar" role="progressbar" aria-valuenow="${currentIndex + 1}" aria-valuemin="1" aria-valuemax="${total}">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>

        <div class="quiz-topic-row">
          <span class="topic-badge topic-badge--${question.visualType}">${topicLabel}</span>
        </div>

        ${physicsVisual}

        <h2 class="question-text">${question.question}</h2>

        <div class="options-list" role="radiogroup" aria-label="Answer choices">
          ${optionsHtml}
        </div>

        ${validationHtml}
        ${feedbackHtml}

        <div class="quiz-actions">
          ${
            showFeedback
              ? `<button type="button" class="btn btn-primary" id="next-btn">
                  ${currentIndex + 1 < total ? "Next Question" : "See Results"}
                </button>`
              : `<button type="button" class="btn btn-primary" id="submit-btn">Check Answer</button>`
          }
        </div>
      </div>
    </section>
  `;

  if (!showFeedback) {
    container.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        handlers.onSelectAnswer(Number(btn.dataset.index));
      });
    });

    container.querySelector("#submit-btn").addEventListener("click", handlers.onSubmit);
  } else {
    container.querySelector("#next-btn").addEventListener("click", handlers.onNext);
  }
}
