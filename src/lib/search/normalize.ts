export function normalizeUzbekText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[‘’`ʻʼ'´]/g, "'")
    .replace(/o'/g, "o")
    .replace(/g'/g, "g")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export interface ProblemMapping {
  phrases: string[];
  topicIds: string[];
}

export const PROBLEM_SEARCH_MAPPINGS: ProblemMapping[] = [
  {
    phrases: ["savdo bor lekin foyda yoq", "foyda yoq", "foyda kam", "pul qolmayapti", "zarar"],
    topicIds: ["tannarx", "foyda-marjasi", "pul-oqimi", "zararsizlik-nuqtasi", "tushum-va-foyda"],
  },
  {
    phrases: ["narx qoyish", "narx belgilash", "ustama", "qimmat", "arzon"],
    topicIds: ["ustama-narx", "foyda-marjasi", "tannarx"],
  },
  {
    phrases: ["qayerda ochish", "hudud tanlash", "bozor tahlili", "filial"],
    topicIds: ["bozor-hajmi", "mijoz-segmenti", "raqobatchilar"],
  },
  {
    phrases: ["xodim", "jamoa", "sifat tushib ketdi", "boshqaruv", "masshtab"],
    topicIds: ["xodimlarni-oqitish", "operatsion-jarayon", "risklarni-baholash"],
  },
  {
    phrases: ["biznes boshlash", "50 mln", "goya", "nimadan boshlay"],
    topicIds: ["mijoz-segmenti", "bozor-hajmi", "tannarx", "zararsizlik-nuqtasi"],
  },
];

export function matchProblemTopics(query: string): string[] {
  const normalized = normalizeUzbekText(query);
  if (!normalized) return [];

  const matched = new Set<string>();
  for (const mapping of PROBLEM_SEARCH_MAPPINGS) {
    for (const phrase of mapping.phrases) {
      if (normalized.includes(phrase) || phrase.includes(normalized)) {
        if (normalized.length >= 4) {
          mapping.topicIds.forEach((id) => matched.add(id));
        }
      }
    }
  }
  return Array.from(matched);
}
