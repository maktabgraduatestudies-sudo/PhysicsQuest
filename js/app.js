const SCREENS = {
  HOME: "home",
  DIFFICULTY: "difficulty",
  TOPIC: "topic",
  QUIZ: "quiz",
  RESULTS: "results",
};

const app = document.getElementById("app");

const state = {
  screen: SCREENS.HOME,
  difficulty: null,
  selectedTopics: [],
  questions: [],
  currentIndex: 0,
  score: 0,
  selectedIndex: null,
  showFeedback: false,
};

function render() {
  switch (state.screen) {
    case SCREENS.HOME:
      renderHomeScreen(app, { onStart: goToDifficulty });
      break;

    case SCREENS.DIFFICULTY:
      renderDifficultyScreen(app, {
        onSelect: goToTopic,
        onBack: goToHome,
      });
      break;

    case SCREENS.TOPIC:
      renderTopicScreen(app, {
        difficulty: state.difficulty,
        onStart: startQuiz,
        onBack: goToDifficulty,
      });
      break;

    case SCREENS.QUIZ:
      renderQuizScreen(
        app,
        {
          questions: state.questions,
          currentIndex: state.currentIndex,
          score: state.score,
          selectedIndex: state.selectedIndex,
          showFeedback: state.showFeedback,
          difficulty: state.difficulty,
        },
        {
          onSelectAnswer: selectAnswer,
          onSubmit: submitAnswer,
          onNext: nextQuestion,
        }
      );
      break;

    case SCREENS.RESULTS:
      renderResultsScreen(app, {
        score: state.score,
        total: state.questions.length,
        difficulty: state.difficulty,
        topics: state.selectedTopics,
        onRestart: goToHome,
      });
      break;
  }
}

function goToHome() {
  state.screen = SCREENS.HOME;
  state.difficulty = null;
  state.selectedTopics = [];
  state.questions = [];
  state.currentIndex = 0;
  state.score = 0;
  state.selectedIndex = null;
  state.showFeedback = false;
  render();
}

function goToDifficulty() {
  state.screen = SCREENS.DIFFICULTY;
  render();
}

function goToTopic(difficulty) {
  state.difficulty = difficulty;
  state.screen = SCREENS.TOPIC;
  render();
}

function startQuiz(selectedTopics) {
  state.selectedTopics = selectedTopics;
  state.questions = getQuestionsForQuiz(state.difficulty, selectedTopics);
  state.currentIndex = 0;
  state.score = 0;
  state.selectedIndex = null;
  state.showFeedback = false;
  state.screen = SCREENS.QUIZ;
  render();
}

function selectAnswer(index) {
  state.selectedIndex = index;
  render();
}

function submitAnswer() {
  if (state.selectedIndex === null) {
    const msg = document.getElementById("validation-msg");
    if (msg) msg.classList.remove("hidden");
    return;
  }

  const question = state.questions[state.currentIndex];
  const selectedAnswer = question.options[state.selectedIndex];

  if (selectedAnswer === question.correctAnswer) {
    state.score += 1;
  }

  state.showFeedback = true;
  render();
}

function nextQuestion() {
  if (state.currentIndex + 1 < state.questions.length) {
    state.currentIndex += 1;
    state.selectedIndex = null;
    state.showFeedback = false;
    render();
  } else {
    state.screen = SCREENS.RESULTS;
    render();
  }
}

render();
