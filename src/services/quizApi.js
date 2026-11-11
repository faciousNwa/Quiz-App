// Dynamic Quiz API Service integrating Open Trivia Database (OpenTDB)

export const LIVE_CATEGORIES = [
  { id: "0", name: "Any Topic (Mixed)", icon: "Sparkles", description: "Random questions across all topics in the universe" },
  { id: "18", name: "Computers & Tech", icon: "Cpu", description: "Hardware, software, programming & internet history" },
  { id: "17", name: "Science & Nature", icon: "Atom", description: "Physics, chemistry, biology, space & astronomy" },
  { id: "19", name: "Math & Logic", icon: "FileCode2", description: "Puzzles, numbers, geometry & logical reasoning" },
  { id: "9", name: "General Knowledge", icon: "Globe", description: "World facts, geography, trivia & culture" },
  { id: "15", name: "Video Games", icon: "Gamepad2", description: "Retro classics, consoles, modern esports & lore" },
  { id: "23", name: "World History", icon: "Landmark", description: "Ancient civilizations, revolutions & modern eras" },
  { id: "11", name: "Cinema & Movies", icon: "Clapperboard", description: "Directors, oscar winners, cinematic lore & franchises" },
];

// Helper to decode HTML entities (e.g. &quot;, &#039;, &amp;)
export function decodeHtmlEntities(str) {
  if (!str) return "";
  const txt = document.createElement("textarea");
  txt.innerHTML = str;
  return txt.value;
}

// Fisher-Yates array shuffler
function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Fetches dynamic quiz questions from Open Trivia DB API
 * @param {Object} options
 * @param {number} options.amount - Number of questions (default 10)
 * @param {string} options.categoryId - Category ID ("0" for any)
 * @param {string} options.difficulty - 'easy' | 'medium' | 'hard' | 'all'
 * @returns {Promise<Array>} Normalized array of quiz question objects
 */
export async function fetchLiveQuestions({
  amount = 10,
  categoryId = "0",
  difficulty = "all",
} = {}) {
  let url = `https://opentdb.com/api.php?amount=${amount}&type=multiple`;

  if (categoryId && categoryId !== "0") {
    url += `&category=${categoryId}`;
  }

  if (difficulty && difficulty !== "all") {
    url += `&difficulty=${difficulty}`;
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Server returned HTTP ${response.status}`);
  }

  const data = await response.json();

  if (data.response_code !== 0 && (!data.results || data.results.length === 0)) {
    if (data.response_code === 1) {
      throw new Error("No questions available for this exact filter combination. Try selecting 'Any' difficulty.");
    } else if (data.response_code === 5) {
      throw new Error("Too many live requests. Please wait a few seconds and try again.");
    } else {
      throw new Error(`Open Trivia DB returned error code ${data.response_code}`);
    }
  }

  // Normalize API data structure to match our app schema
  const normalized = data.results.map((item, index) => {
    const decodedQuestion = decodeHtmlEntities(item.question);
    const decodedCorrect = decodeHtmlEntities(item.correct_answer);
    const decodedIncorrect = item.incorrect_answers.map(decodeHtmlEntities);

    // Combine and shuffle options
    const allOptions = shuffleArray([decodedCorrect, ...decodedIncorrect]);
    const correctIndex = allOptions.indexOf(decodedCorrect);

    return {
      id: `live_${Date.now()}_${index}`,
      category: item.category,
      difficulty: item.difficulty,
      question: decodedQuestion,
      options: allOptions,
      correctAnswer: correctIndex,
      explanation: `The verified correct answer is: "${decodedCorrect}". Category: ${decodeHtmlEntities(item.category)}.`,
      isLive: true,
    };
  });

  return normalized;
}

