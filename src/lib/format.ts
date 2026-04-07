function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceFractions(text: string) {
  return text.replace(
    /(?<![\w>])([A-Za-z0-9()+-]+)\/([A-Za-z0-9()+-]+)(?![\w<])/g,
    (_, numerator: string, denominator: string) =>
      `<span class="math-frac"><span class="math-frac__top">${numerator}</span><span class="math-frac__bottom">${denominator}</span></span>`,
  );
}

export function formatMathHtml(text: string) {
  return replaceFractions(
    escapeHtml(text)
      .replace(/\^2/g, "²")
      .replace(/\^3/g, "³")
      .replace(/sqrt\(/g, "√(")
      .replace(/>=/g, "≥")
      .replace(/<=/g, "≤"),
  );
}
