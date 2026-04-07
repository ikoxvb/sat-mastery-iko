import { notFound } from "next/navigation";
import { MathTopicViewer } from "@/components/question-bank/math-topic-viewer";
import { getMathTopic } from "@/src/data/mathQuestionBank";

export default function FocusMathTopicPage({
  params,
}: {
  params: { topicSlug: string };
}) {
  const topic = getMathTopic(params.topicSlug);

  if (!topic) {
    notFound();
  }

  return <MathTopicViewer topic={topic} focusMode goBackHref="/dashboard/question-bank" />;
}
