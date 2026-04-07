import { ExamInterface } from "@/components/exam/exam-interface";
import { mathQuestions, readingQuestions } from "@/src/data/questions";

export default function TakeTestPage() {
  const questions = [...readingQuestions.slice(0, 6), ...mathQuestions.slice(0, 6)];

  return (
    <ExamInterface
      title="Professional Exam Interface"
      questions={questions}
      initialIndex={0}
      bankHref="/dashboard"
    />
  );
}
