/**
 * PhysicsQuest question bank — 15 physics questions.
 *
 * Fields: id, difficulty, topic, question, options, correctAnswer,
 * explanation, visualType
 *
 * Topics: Motion, Forces, Energy, Electricity, Waves
 */
const QUESTIONS = [
  // ── Easy (5) ──────────────────────────────────────────────────────────
  {
    id: 1,
    difficulty: "easy",
    topic: "Motion",
    question: "What is the formula for speed?",
    options: ["distance / time", "force / mass", "mass × acceleration", "energy / time"],
    correctAnswer: "distance / time",
    explanation:
      "Speed measures how fast an object moves. It equals the distance traveled divided by the time taken.",
    visualType: "motion",
  },
  {
    id: 2,
    difficulty: "easy",
    topic: "Forces",
    question: "What is the SI unit of force?",
    options: ["Joule", "Newton", "Watt", "Pascal"],
    correctAnswer: "Newton",
    explanation:
      "Force is measured in newtons (N). One newton is the force needed to accelerate a 1 kg mass at 1 m/s².",
    visualType: "forces",
  },
  {
    id: 3,
    difficulty: "easy",
    topic: "Energy",
    question: "What type of energy does a moving object have?",
    options: ["Potential energy", "Kinetic energy", "Thermal energy", "Chemical energy"],
    correctAnswer: "Kinetic energy",
    explanation:
      "Kinetic energy is the energy of motion. The faster and heavier an object, the more kinetic energy it has.",
    visualType: "energy",
  },
  {
    id: 4,
    difficulty: "easy",
    topic: "Electricity",
    question: "What is the SI unit of electric current?",
    options: ["Volt (V)", "Ohm (Ω)", "Ampere (A)", "Coulomb (C)"],
    correctAnswer: "Ampere (A)",
    explanation:
      "Electric current is the rate of charge flow, measured in amperes (A). One ampere equals one coulomb of charge per second.",
    visualType: "electricity",
  },
  {
    id: 5,
    difficulty: "easy",
    topic: "Waves",
    question:
      "Sound waves in air travel by compressions and rarefactions. What type of wave is this?",
    options: ["Transverse wave", "Longitudinal wave", "Electromagnetic wave", "Standing wave only"],
    correctAnswer: "Longitudinal wave",
    explanation:
      "In a longitudinal wave, particles vibrate parallel to the wave direction. Sound in air is a longitudinal mechanical wave.",
    visualType: "waves",
  },

  // ── Medium (5) ──────────────────────────────────────────────────────
  {
    id: 6,
    difficulty: "medium",
    topic: "Motion",
    question: "A cyclist travels 150 meters in 30 seconds at constant speed. What is the average speed?",
    options: ["3 m/s", "5 m/s", "15 m/s", "45 m/s"],
    correctAnswer: "5 m/s",
    explanation:
      "Average speed = total distance ÷ total time = 150 m ÷ 30 s = 5 m/s.",
    visualType: "motion",
  },
  {
    id: 7,
    difficulty: "medium",
    topic: "Forces",
    question: "A 4 kg box accelerates at 2 m/s². What is the net force on the box? (Use F = ma)",
    options: ["2 N", "4 N", "8 N", "16 N"],
    correctAnswer: "8 N",
    explanation:
      "Newton's second law: F = ma = 4 kg × 2 m/s² = 8 N. Net force equals mass times acceleration.",
    visualType: "forces",
  },
  {
    id: 8,
    difficulty: "medium",
    topic: "Energy",
    question:
      "How much work is done when a 10 N force moves an object 3 m in the same direction as the force?",
    options: ["3 J", "10 J", "13 J", "30 J"],
    correctAnswer: "30 J",
    explanation:
      "When force and displacement point the same way, work W = Fd = 10 N × 3 m = 30 J.",
    visualType: "energy",
  },
  {
    id: 9,
    difficulty: "medium",
    topic: "Electricity",
    question:
      "According to Ohm's law, what is the relationship between voltage (V), current (I), and resistance (R)?",
    options: ["V = I + R", "V = I / R", "V = IR", "V = I²R"],
    correctAnswer: "V = IR",
    explanation:
      "Ohm's law states V = IR. Voltage equals current multiplied by resistance in a simple circuit.",
    visualType: "electricity",
  },
  {
    id: 10,
    difficulty: "medium",
    topic: "Waves",
    question:
      "If the frequency of a wave doubles while its speed stays constant, what happens to its wavelength?",
    options: ["It doubles", "It stays the same", "It is halved", "It quadruples"],
    correctAnswer: "It is halved",
    explanation:
      "Wave speed v = fλ. If speed is constant and frequency f doubles, wavelength λ must be halved.",
    visualType: "waves",
  },

  // ── Hard (5) ────────────────────────────────────────────────────────
  {
    id: 11,
    difficulty: "hard",
    topic: "Motion",
    question:
      "A projectile is launched at 20 m/s at 30° above the horizontal. What is the horizontal component of its initial velocity? (cos 30° ≈ 0.87)",
    options: ["10 m/s", "17.3 m/s", "20 m/s", "5 m/s"],
    correctAnswer: "17.3 m/s",
    explanation:
      "The horizontal component is vₓ = v cos θ = 20 m/s × cos 30° ≈ 20 × 0.87 = 17.3 m/s.",
    visualType: "motion",
  },
  {
    id: 12,
    difficulty: "hard",
    topic: "Forces",
    question:
      "A 2 kg object falls freely near Earth's surface (g ≈ 9.8 m/s²). What is the gravitational force on it?",
    options: ["4.9 N", "9.8 N", "19.6 N", "39.2 N"],
    correctAnswer: "19.6 N",
    explanation:
      "Gravitational force (weight) F = mg = 2 kg × 9.8 m/s² = 19.6 N.",
    visualType: "forces",
  },
  {
    id: 13,
    difficulty: "hard",
    topic: "Energy",
    question: "A 2 kg object moves at 6 m/s. What is its kinetic energy? (Use KE = ½mv²)",
    options: ["12 J", "18 J", "36 J", "72 J"],
    correctAnswer: "36 J",
    explanation:
      "Kinetic energy KE = ½mv² = ½ × 2 kg × (6 m/s)² = ½ × 2 × 36 = 36 J.",
    visualType: "energy",
  },
  {
    id: 14,
    difficulty: "hard",
    topic: "Electricity",
    question: "What is the magnitude of the electric field at distance r from a point charge Q in vacuum?",
    options: ["E = Q / r", "E = kQ / r²", "E = kQ² / r", "E = Qr / k"],
    correctAnswer: "E = kQ / r²",
    explanation:
      "For a point charge, E = kQ / r², where k ≈ 9 × 10⁹ N·m²/C². Field strength decreases with the square of distance.",
    visualType: "electricity",
  },
  {
    id: 15,
    difficulty: "hard",
    topic: "Waves",
    question:
      "In the photoelectric effect, increasing light intensity above the threshold frequency mainly increases what?",
    options: [
      "The kinetic energy of each emitted electron",
      "The number of electrons emitted per second",
      "The work function of the metal",
      "The threshold frequency",
    ],
    correctAnswer: "The number of electrons emitted per second",
    explanation:
      "Above the threshold frequency, higher intensity means more photons per second, so more electrons are ejected. Each electron's maximum kinetic energy depends on frequency, not intensity.",
    visualType: "waves",
  },
];

/**
 * Returns questions filtered by difficulty and selected topic visualTypes.
 */
function getQuestionsForQuiz(difficulty, selectedTopics) {
  return QUESTIONS.filter(
    (q) => q.difficulty === difficulty && selectedTopics.includes(q.visualType)
  );
}

/**
 * Returns the index of the correct answer within a question's options.
 */
function getCorrectIndex(question) {
  return question.options.indexOf(question.correctAnswer);
}
