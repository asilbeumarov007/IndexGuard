import type { SourceStatus } from "./content";

export type CompetencyId =
  | "moliyaviy_savodxonlik"
  | "marketing"
  | "strategik_fikrlash"
  | "risklarni_baholash"
  | "xodimlarni_boshqarish"
  | "bozor_tahlili"
  | "malumotlar_bilan_ishlash"
  | "operatsion_boshqaruv";

export interface CompetencyMeta {
  id: CompetencyId;
  title: string;
  shortTitle: string;
  description: string;
  recommendedTopicIds: string[];
}

export interface SimulationMetrics {
  capitalMillionUzs: number;
  monthlyProfitMillionUzs: number;
  capacityPercent: number;
  qualityScore: number;
  employeeSatisfaction: number;
  riskLevel: number; // 0-100 (lower is safer)
  operationalReadiness: number;
}

export interface MetricDelta {
  capitalMillionUzs?: number;
  monthlyProfitMillionUzs?: number;
  capacityPercent?: number;
  qualityScore?: number;
  employeeSatisfaction?: number;
  riskLevel?: number;
  operationalReadiness?: number;
}

export interface DecisionFeedback {
  outcomeSummary: string;
  pros: string[];
  risks: string[];
  realBusinessNote: string;
  conceptLearned: string;
  conceptExplanation: string;
  mentorStrength: string;
  mentorMissingFactors: string[];
  mentorQuestion: string;
  recommendedTopicIds: string[];
}

export interface DecisionOption {
  id: string;
  label: string;
  title: string;
  description: string;
  opportunityCost: string;
  deltas: MetricDelta;
  competencyScores: {
    competencyId: CompetencyId;
    earned: number;
    available: number;
    reason: string;
  }[];
  feedback: DecisionFeedback;
}

export interface SimulationStep {
  id: string;
  order: number;
  type: "decision" | "financial_calculator" | "open_data_decision";
  title: string;
  objective: string;
  context: string;
  evidenceNote: string;
  evidenceStatus: SourceStatus;
  options: DecisionOption[];
  missingDataOptions?: { id: string; label: string; isCritical: boolean }[];
}

export interface Simulation {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  companyName: string;
  disclaimer: string;
  estimatedMinutes: number;
  initialMetrics: SimulationMetrics;
  steps: SimulationStep[];
}

export interface DecisionRecord {
  stepId: string;
  stepOrder: number;
  optionId: string;
  selectedRegionId?: string;
  missingDataSelected?: string[];
  reasoningNote?: string;
  calculatorInputs?: {
    sellingPrice: number;
    variableCost: number;
    fixedCosts: number;
    salesVolume: number;
  };
  metricsBefore: SimulationMetrics;
  metricsAfter: SimulationMetrics;
  timestamp: string;
}

export interface SimulationAttempt {
  simulationId: string;
  startedAt: string;
  completedAt?: string;
  currentStepIndex: number;
  metrics: SimulationMetrics;
  decisions: DecisionRecord[];
  isCompleted: boolean;
}
