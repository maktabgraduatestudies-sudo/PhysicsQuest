# PhysicsQuest

A beginner-friendly physics quiz web app built with HTML, CSS, and JavaScript. Choose a difficulty, pick your topics, answer multiple-choice questions one at a time, and see your score at the end.

## Features

- Homepage with quiz topics and difficulty levels
- Three difficulty levels: Easy, Medium, Hard
- Five physics topics: Motion, Forces, Energy, Electricity, Waves
- One question at a time with multiple-choice answers
- Input validation before submitting an answer
- Immediate feedback and explanations after each question
- Topic-specific animated visuals during the quiz
- Final results screen with score and restart option
- Responsive design for desktop and mobile

## Requirements

- A modern web browser (Chrome, Edge, Firefox, or Safari)
- No backend or database required
- Optional: [Node.js](https://nodejs.org/) if you want to use the local server launcher

## Setup

1. Download or clone this project to your computer.
2. Open the project folder:

```
1-PhysicsQuest/
```

That is all you need. The app runs entirely in the browser.

## How to Run

### Option 1: Open directly (recommended)

1. Go to the project folder.
2. Double-click **`index.html`**.
3. The app opens in your default browser.

### Option 2: Use the local server launcher (optional)

If you have Node.js installed:

1. Double-click **`start-app.bat`** (Windows), or run in a terminal:

```powershell
cd path\to\1-PhysicsQuest
npx serve -l 5500 .
```

2. Open [http://localhost:5500](http://localhost:5500) in your browser.

## Usage

1. On the homepage, click **Start Quiz**.
2. Choose a **difficulty**: Easy, Medium, or Hard.
3. Select one or more **topics** (all are selected by default).
4. Click **Start Quiz**.
5. For each question:
   - Read the question and topic visual
   - Select an answer
   - Click **Check Answer**
   - Read the feedback and explanation
   - Click **Next Question**
6. On the results screen, view your score and click **Play Again** to restart.

## Project Structure

```
1-PhysicsQuest/
├── index.html              # Main entry point
├── start-app.bat           # Optional local server launcher
├── README.md               # Setup and usage guide
├── css/
│   └── styles.css          # App styles and animations
└── js/
    ├── app.js              # App state and navigation
    ├── questions.js        # Question data (15 questions)
    └── components/
        ├── HomeScreen.js
        ├── DifficultyScreen.js
        ├── TopicScreen.js
        ├── QuizScreen.js
        ├── ResultsScreen.js
        ├── PhysicsVisual.js
        └── PhysicsVisual.jsx   # React version (optional reference)
```

## Adding Questions

Edit **`js/questions.js`**. Each question uses this format:

```javascript
{
  id: 1,
  difficulty: "easy",
  topic: "Motion",
  question: "Your question here?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correctAnswer: "Option A",
  explanation: "Short explanation of the correct answer.",
  visualType: "motion"
}
```

**visualType** must be one of: `motion`, `forces`, `energy`, `electricity`, `waves`

## License

This project is for educational use.
