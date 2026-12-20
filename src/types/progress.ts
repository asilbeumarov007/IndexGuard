import type { CompetencyId } from "./simulation";

export interface ScoreEvidence {
  id: string;
  sourceType: "simulation" | "data_challenge";
  sourceId: string;
  stepId: string;
  competencyId: CompetencyId;
  earned: number;
  available: number;
  reason: string;
  recordedAt: string;
}

export interface Bookmark {
  id: string;
  itemType: "content" | "case" | "challenge";
  itemSlug: string;
  title: string;
  savedAt: string;
}

export interface CompletedChallenge {
  challengeId: string;
  selectedOptionId: string;
  selectedMissingInfo: string[];
  completedAt: string;
}

export interface UserPreferences {
  learnerName: string;
  isDemoPersona: boolean;
  reducedMotion: boolean;
}
