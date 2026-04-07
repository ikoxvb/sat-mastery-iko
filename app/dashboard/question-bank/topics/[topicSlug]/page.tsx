import { redirect } from "next/navigation";

export default function LegacyReadingWritingTopicPage({
  params,
}: {
  params: { topicSlug: string };
}) {
  redirect(`/question-bank/topics/${params.topicSlug}`);
}
