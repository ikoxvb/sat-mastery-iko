function roundToTen(value: number) {
  return Math.round(value / 10) * 10;
}

export function toSatScore(correct: number, total: number) {
  const ratio = total === 0 ? 0 : correct / total;
  return roundToTen(400 + ratio * 1200);
}

export function sectionScore(correct: number, total: number) {
  const ratio = total === 0 ? 0 : correct / total;
  return Math.max(200, Math.min(800, roundToTen(200 + ratio * 600)));
}

export function digitalSatSectionScore(
  moduleOneCorrect: number,
  moduleTwoCorrect: number,
  moduleOneTotal: number,
  moduleTwoTotal: number,
  adaptive = true,
) {
  const moduleOneRatio = moduleOneTotal === 0 ? 0 : moduleOneCorrect / moduleOneTotal;
  const moduleTwoRatio = moduleTwoTotal === 0 ? 0 : moduleTwoCorrect / moduleTwoTotal;
  const rawRatio =
    (moduleOneCorrect + moduleTwoCorrect) / (moduleOneTotal + moduleTwoTotal);

  const baseScore = 200 + rawRatio * 540;

  if (!adaptive) {
    return Math.max(200, Math.min(800, roundToTen(baseScore)));
  }

  const routingStrength = Math.pow(moduleOneRatio, 1.7) * Math.pow(moduleTwoRatio, 1.5);
  const adaptiveBonus = routingStrength * 60;

  return Math.max(200, Math.min(800, roundToTen(baseScore + adaptiveBonus)));
}

export function accuracy(correct: number, total: number) {
  return total === 0 ? 0 : Math.round((correct / total) * 100);
}
