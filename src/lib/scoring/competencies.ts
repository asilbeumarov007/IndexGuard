import type { ScoreEvidence } from "@/types/progress";
import type { CompetencyId, CompetencyMeta } from "@/types/simulation";

export interface CompetencyResult {
  meta: CompetencyMeta;
  score: number | null; // null = Hali baholanmagan
  earnedPoints: number;
  availablePoints: number;
  evidenceCount: number;
  evidenceItems: ScoreEvidence[];
  levelLabel: string;
}

export function calculateCompetencyResults(
  competencies: CompetencyMeta[],
  evidence: ScoreEvidence[]
): CompetencyResult[] {
  return competencies.map((meta) => {
    const items = evidence.filter((e) => e.competencyId === meta.id);
    const earnedPoints = items.reduce((sum, item) => sum + item.earned, 0);
    const availablePoints = items.reduce((sum, item) => sum + item.available, 0);
    const score =
      availablePoints > 0 ? Math.round((100 * earnedPoints) / availablePoints) : null;

    let levelLabel = "Hali baholanmagan";
    if (score !== null) {
      if (score >= 85) levelLabel = "Kuchli namoyon etildi";
      else if (score >= 65) levelLabel = "Yaxshi rivojlanmoqda";
      else if (score >= 45) levelLabel = "Asosiy tushuncha bor";
      else levelLabel = "Chuqurroq mashq tavsiya etiladi";
    }

    return {
      meta,
      score,
      earnedPoints,
      availablePoints,
      evidenceCount: items.length,
      evidenceItems: items,
      levelLabel,
    };
  });
}

export function getStrongestCompetencies(
  results: CompetencyResult[],
  limit = 3
): CompetencyResult[] {
  return results
    .filter((r) => r.score !== null)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
    .slice(0, limit);
}

export function getWeakestCompetencies(
  results: CompetencyResult[],
  limit = 3
): CompetencyResult[] {
  return results
    .filter((r) => r.score !== null)
    .sort((a, b) => (a.score ?? 0) - (b.score ?? 0))
    .slice(0, limit);
}

export function getRecommendedTopicIds(
  results: CompetencyResult[]
): string[] {
  const weak = results
    .filter((r) => r.score !== null && r.score < 75)
    .sort((a, b) => (a.score ?? 0) - (b.score ?? 0));

  const topicIds = new Set<string>();
  for (const comp of weak) {
    comp.meta.recommendedTopicIds.forEach((id) => topicIds.add(id));
  }
  return Array.from(topicIds);
}

export function getCompetencyTitleMap(
  competencies: CompetencyMeta[]
): Record<CompetencyId, string> {
  return competencies.reduce(
    (acc, item) => {
      acc[item.id] = item.title;
      return acc;
    },
    {} as Record<CompetencyId, string>
  );
}
