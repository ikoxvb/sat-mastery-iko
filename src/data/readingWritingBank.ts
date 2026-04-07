import { getSyntheticQuestions } from "@/src/data/generatedReadingWriting";

export type ReadingWritingTopic = {
  slug: string;
  title: string;
  category: string;
  count: number;
  completed: number;
  description: string;
  accent: string;
  samples: Array<{
    id: string;
    difficulty: "easy" | "medium" | "hard";
    prompt: string;
    label: string;
    stimulus?: string;
    textOne?: string;
    textTwo?: string;
    choices?: string[];
    correctIndex?: number;
    explanation?: string;
  }>;
};

export const readingWritingTopics: ReadingWritingTopic[] = [
  {
    slug: "cross-text-connections",
    title: "Cross-Text Connections",
    category: "Craft and Structure",
    count: 20,
    completed: 0,
    description: "Compare two short texts and identify how their claims, evidence, or perspectives connect.",
    accent: "from-sky-500 to-cyan-400",
    samples: getSyntheticQuestions("cross-text-connections"),
  },
  {
    slug: "text-structure-and-purpose",
    title: "Text Structure and Purpose",
    category: "Craft and Structure",
    count: 20,
    completed: 0,
    description: "Recognize how a passage is organized and why the author included a sentence, example, or transition.",
    accent: "from-violet-500 to-fuchsia-500",
    samples: getSyntheticQuestions("text-structure-and-purpose"),
  },
  {
    slug: "words-in-context",
    title: "Words in Context",
    category: "Craft and Structure",
    count: 20,
    completed: 0,
    description: "Decide which meaning of a word or phrase best fits the sentence and the passage context.",
    accent: "from-amber-400 to-orange-500",
    samples: getSyntheticQuestions("words-in-context"),
  },
  {
    slug: "rhetorical-synthesis",
    title: "Rhetorical Synthesis",
    category: "Expression of Ideas",
    count: 20,
    completed: 0,
    description: "Select the sentence that best uses bullet-point notes to meet a specific writing goal.",
    accent: "from-emerald-500 to-teal-400",
    samples: getSyntheticQuestions("rhetorical-synthesis"),
  },
  {
    slug: "transitions",
    title: "Transitions",
    category: "Expression of Ideas",
    count: 20,
    completed: 0,
    description: "Pick the transition that best shows contrast, cause and effect, continuation, or emphasis.",
    accent: "from-rose-500 to-pink-500",
    samples: getSyntheticQuestions("transitions"),
  },
  {
    slug: "central-ideas-and-details",
    title: "Central Ideas and Details",
    category: "Information and Ideas",
    count: 20,
    completed: 0,
    description: "Identify the main idea of a passage and the details that best support it.",
    accent: "from-indigo-500 to-blue-500",
    samples: getSyntheticQuestions("central-ideas-and-details"),
  },
  {
    slug: "command-of-evidence",
    title: "Command of Evidence",
    category: "Information and Ideas",
    count: 20,
    completed: 0,
    description: "Choose the evidence that best supports a claim, interpretation, or answer to a previous question.",
    accent: "from-teal-500 to-cyan-500",
    samples: getSyntheticQuestions("command-of-evidence"),
  },
  {
    slug: "inferences",
    title: "Inferences",
    category: "Information and Ideas",
    count: 20,
    completed: 0,
    description: "Figure out what the text strongly suggests, even if it is not stated directly.",
    accent: "from-lime-500 to-emerald-500",
    samples: getSyntheticQuestions("inferences"),
  },
  {
    slug: "boundaries",
    title: "Boundaries",
    category: "Standard English Conventions",
    count: 20,
    completed: 0,
    description: "Master punctuation and sentence boundaries, including commas, semicolons, colons, and dashes.",
    accent: "from-slate-700 to-slate-500",
    samples: getSyntheticQuestions("boundaries"),
  },
  {
    slug: "form-structure-and-sense",
    title: "Form, Structure, and Sense",
    category: "Standard English Conventions",
    count: 20,
    completed: 0,
    description: "Fix agreement, verb form, modifier placement, and sentence clarity problems.",
    accent: "from-zinc-500 to-neutral-700",
    samples: getSyntheticQuestions("form-structure-and-sense"),
  },
];

export const readingWritingGroups = [
  {
    title: "Craft and Structure",
    total: readingWritingTopics
      .filter((topic) => topic.category === "Craft and Structure")
      .reduce((sum, topic) => sum + topic.count, 0),
    topics: readingWritingTopics.filter((topic) => topic.category === "Craft and Structure"),
  },
  {
    title: "Expression of Ideas",
    total: readingWritingTopics
      .filter((topic) => topic.category === "Expression of Ideas")
      .reduce((sum, topic) => sum + topic.count, 0),
    topics: readingWritingTopics.filter((topic) => topic.category === "Expression of Ideas"),
  },
  {
    title: "Information and Ideas",
    total: readingWritingTopics
      .filter((topic) => topic.category === "Information and Ideas")
      .reduce((sum, topic) => sum + topic.count, 0),
    topics: readingWritingTopics.filter((topic) => topic.category === "Information and Ideas"),
  },
  {
    title: "Standard English Conventions",
    total: readingWritingTopics
      .filter((topic) => topic.category === "Standard English Conventions")
      .reduce((sum, topic) => sum + topic.count, 0),
    topics: readingWritingTopics.filter((topic) => topic.category === "Standard English Conventions"),
  },
];

export function getReadingWritingTopic(slug: string) {
  return readingWritingTopics.find((topic) => topic.slug === slug) ?? null;
}
