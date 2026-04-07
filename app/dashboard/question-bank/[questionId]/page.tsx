import { notFound } from "next/navigation";
import { ExamInterface } from "@/components/exam/exam-interface";
import { mathQuestions } from "@/src/data/questions";

export default function QuestionPage({
  params,
}: {
  params: { questionId: string };
}) {
  const index = mathQuestions.findIndex((question) => question.id === params.questionId);

  if (index === -1) {
    notFound();
  }

  return (
    <ExamInterface
      title="Math Question Page"
      questions={mathQuestions}
      initialIndex={index}
      bankHref="/dashboard/question-bank"
    />
  );
}
