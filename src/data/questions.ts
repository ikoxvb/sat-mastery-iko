import type { Difficulty, Question, Subject } from "../types";

const readingPassages = [
  "In the early twentieth century, city planners learned that public transportation shapes more than traffic patterns. It influences which neighborhoods thrive, where businesses cluster, and how quickly opportunity can spread from one part of a city to another.",
  "Marine biologists studying coral reefs often describe them as living archives. Each layer of reef growth preserves evidence about ocean temperature, storm frequency, and the broader health of coastal ecosystems over long stretches of time.",
  "Historians of technology note that inventions rarely transform society all at once. Instead, they tend to pass through a quieter phase in which communities adapt habits, language, and expectations around the new tool.",
  "Researchers analyzing student learning found that brief retrieval practice, when spaced over several days, improved long-term retention more than a single extended review session completed the night before an exam.",
  "Writers who revise effectively do more than correct grammar. They reconsider structure, emphasis, and pacing so that each paragraph supports the argument without distracting from it."
];

const readingDomains = [
  "Information and Ideas",
  "Craft and Structure",
  "Expression of Ideas",
  "Rhetorical Synthesis"
];

const mathDomains = [
  "Algebra",
  "Advanced Math",
  "Problem-Solving",
  "Geometry and Trigonometry"
];

const difficulties: Difficulty[] = ["easy", "medium", "hard"];

const pdfHardMathQuestions: Question[] = [
  {
    id: "pdf-hard-math-1",
    subject: "math",
    domain: "Advanced Math",
    difficulty: "hard",
    prompt: "The quadratic function ax² + 200x + c has at least one real solution. What is the greatest possible value of ac?",
    choices: ["8000", "9000", "10000", "12000"],
    answerIndex: 2,
    explanation:
      "For a quadratic to have at least one real solution, the discriminant must be nonnegative: 200² - 4ac >= 0. So 40000 - 4ac >= 0, which gives ac <= 10000. This question was sourced from the user's PrepPros hard SAT math PDF.",
  },
  {
    id: "pdf-hard-math-2",
    subject: "math",
    domain: "Advanced Math",
    difficulty: "hard",
    prompt: "What is the value of k/x if the equation 25|x - 4| = k has one solution?",
    choices: ["-5", "5", "0", "10"],
    answerIndex: 2,
    explanation:
      "An absolute value equation has exactly one solution only when the right side is 0. So k = 0, which forces x = 4 and therefore k/x = 0.",
  },
  {
    id: "pdf-hard-math-3",
    subject: "math",
    domain: "Algebra",
    difficulty: "hard",
    prompt: "If a > 0, x² + y² = a and xy = a - 10, what is (x + y)² in terms of a?",
    choices: ["a - 20", "2a - 10", "2a - 20", "3a - 20"],
    answerIndex: 3,
    explanation:
      "Use the identity (x + y)² = x² + y² + 2xy. Substituting gives a + 2(a - 10) = 3a - 20.",
  },
  {
    id: "pdf-hard-math-4",
    subject: "math",
    domain: "Advanced Math",
    difficulty: "hard",
    prompt: "3x² + bx - 112 = (ax + m)(x - l). Given that a, m, and l are integers, which of the following must be true?",
    choices: ["m is a factor of b", "a is a factor of 112", "a is a factor of b", "l is a factor of 112"],
    answerIndex: 3,
    explanation:
      "Expanding gives ax² + (m - al)x - ml. Matching constants shows -ml = -112, so ml = 112. Therefore l must be a factor of 112.",
  },
  {
    id: "pdf-hard-math-5",
    subject: "math",
    domain: "Advanced Math",
    difficulty: "hard",
    prompt: "In the equation 77x² + (7j + 11k)x + jk = 0, j and k are positive constants. The product of the solutions is ajk, where a is a constant. What is the value of a?",
    choices: ["1/77", "1/11", "1/7", "77"],
    answerIndex: 0,
    explanation:
      "For a quadratic Ax² + Bx + C = 0, the product of the solutions is C/A. Here that product is jk/77, so a = 1/77.",
  },
  {
    id: "pdf-hard-math-6",
    subject: "math",
    domain: "Advanced Math",
    difficulty: "hard",
    prompt: "In the equation 1/(cx) = x/152 - 1/c, c is a constant. If the equation has exactly one solution, what is the value of c?",
    choices: ["-76", "-38", "38", "76"],
    answerIndex: 1,
    explanation:
      "Multiply both sides by 152cx to get cx² - 152x - 152 = 0. For exactly one solution, the discriminant is 0: (-152)² - 4(c)(-152) = 0. Solving gives c = -38.",
  },
  {
    id: "pdf-hard-math-7",
    subject: "math",
    domain: "Advanced Math",
    difficulty: "hard",
    prompt: "In the equation √(a - x) = 46 - x, a is a constant. The equation has exactly one real solution. What is the minimum possible value of 4a?",
    choices: ["92", "183", "184", "211"],
    answerIndex: 1,
    explanation:
      "Let y = 46 - x, so y >= 0 and √(a - 46 + y) = y. Squaring gives y² - y + 46 - a = 0. For exactly one real solution, the discriminant is 0, so 1 - 4(46 - a) = 0 and 4a = 183.",
  },
  {
    id: "pdf-hard-math-8",
    subject: "math",
    domain: "Algebra",
    difficulty: "hard",
    prompt: "If (x - 7)/5 = (x - 4)/3, the value x - 4 is between which of the following pairs of values?",
    choices: ["-9 and -4", "-1 and 1", "2 and 5", "7 and 11"],
    answerIndex: 0,
    explanation:
      "Solve the equation: 3(x - 7) = 5(x - 4), so 3x - 21 = 5x - 20, giving x = -1/2. Then x - 4 = -4.5, which lies between -9 and -4.",
  },
];

function buildReadingQuestion(index: number): Question {
  const passage = readingPassages[index % readingPassages.length];
  const difficulty = difficulties[index % difficulties.length];
  const answerIndex = index % 4;
  const stemVariants = [
    "Which choice best states the main idea of the passage?",
    "Which choice best describes the function of the underlined sentence in the passage?",
    "Which detail would most strengthen the author's claim?",
    "Which inference is most supported by the passage?"
  ];
  const prompt = stemVariants[index % stemVariants.length];
  const subject: Subject = "reading";
  const domain = readingDomains[index % readingDomains.length];
  const baseChoices = [
    "It argues that long-term systems often shape outcomes more than short-term decisions.",
    "It claims that personal preference is the only force behind institutional change.",
    "It rejects the value of evidence gathered over time.",
    "It suggests that progress depends entirely on chance."
  ];
  const choices = Array.from(
    { length: 4 },
    (_, choiceIndex) => baseChoices[(choiceIndex - answerIndex + 4) % 4],
  );

  return {
    id: `reading-${index + 1}`,
    subject,
    domain,
    difficulty,
    passage,
    prompt,
    choices,
    answerIndex,
    explanation:
      "The best answer is the choice that matches the passage's focus on gradual, evidence-based change rather than absolute or unsupported claims."
  };
}

function buildMathQuestion(index: number): Question {
  const difficulty = difficulties[index % difficulties.length];
  const domain = mathDomains[index % mathDomains.length];
  const base = index + 2;
  const coefficient = (index % 5) + 2;
  const constant = (index % 7) + 3;
  const answer = base + coefficient;
  const promptVariants = [
    `If x + ${coefficient} = ${answer}, what is the value of x?`,
    `A line has slope ${coefficient} and passes through (1, ${answer - coefficient}). What is the y-value when x = 2?`,
    `If ${coefficient}y - ${constant} = ${coefficient * base - constant}, what is y?`,
    `A rectangle has width ${coefficient} and area ${coefficient * base}. What is its length?`
  ];
  const prompt = promptVariants[index % promptVariants.length];
  const correctValue =
    index % 4 === 1 ? answer : index % 4 === 3 ? base : index % 4 === 2 ? base : base;
  const answerIndex = index % 4;
  const distractors = [
    correctValue + 1,
    Math.max(1, correctValue - 1),
    correctValue + 2,
    correctValue + coefficient
  ].filter((value, valueIndex, values) => values.indexOf(value) === valueIndex);
  const ordered = [correctValue, ...distractors].slice(0, 4);
  const choices = Array.from({ length: 4 }, (_, choiceIndex) => `${ordered[(choiceIndex - answerIndex + 4) % 4]}`);

  return {
    id: `math-${index + 1}`,
    subject: "math",
    domain,
    difficulty,
    prompt,
    choices,
    answerIndex,
    explanation:
      "Solve step by step: isolate the variable or substitute the requested value, then match the computed result to the answer choices."
  };
}

const reading = Array.from({ length: 110 }, (_, index) => buildReadingQuestion(index));
const math = [...pdfHardMathQuestions, ...Array.from({ length: 110 }, (_, index) => buildMathQuestion(index))];

export const questionBank: Question[] = [...reading, ...math];

export const readingQuestions = questionBank.filter((question) => question.subject === "reading");
export const mathQuestions = questionBank.filter((question) => question.subject === "math");
