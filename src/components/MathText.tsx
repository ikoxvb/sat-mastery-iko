import { formatMathHtml } from "../lib/format";

type Props = {
  text: string;
  className?: string;
};

export function MathText({ text, className }: Props) {
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: formatMathHtml(text) }}
    />
  );
}
