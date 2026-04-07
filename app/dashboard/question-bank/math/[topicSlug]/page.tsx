import { redirect } from "next/navigation";

export default function LegacyMathTopicPage({
  params,
}: {
  params: { topicSlug: string };
}) {
  redirect(`/question-bank/math/${params.topicSlug}`);
}
