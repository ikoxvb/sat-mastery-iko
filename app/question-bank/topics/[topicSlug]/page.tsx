import { notFound } from "next/navigation";
import { ReadingWritingTopicViewer } from "@/components/question-bank/reading-writing-topic-viewer";
import { getReadingWritingTopic } from "@/src/data/readingWritingBank";

export default function FocusReadingWritingTopicPage({
  params,
}: {
  params: { topicSlug: string };
}) {
  const topic = getReadingWritingTopic(params.topicSlug);

  if (!topic) {
    notFound();
  }

  return <ReadingWritingTopicViewer topic={topic} focusMode goBackHref="/dashboard/question-bank" />;
}
