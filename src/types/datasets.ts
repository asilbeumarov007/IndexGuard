import type { SourceStatus } from "./content";
import type { CompetencyId } from "./simulation";

export interface DatasetSource {
  id: string;
  title: string;
  publisher: string;
  sourceUrl: string;
  datasetUrl?: string;
  referencePeriod: string;
  retrievedAt: string;
  unit: string;
  geographicLevel: string;
  methodology: string;
  transformations: string[];
  status: SourceStatus;
}

export interface RegionDataPoint {
  regionId: string;
  regionName: string;
  populationThousands: number;
  avgMonthlyWageThousandUzs: number;
  wageGrowthPercent: number;
  activeFoodBusinesses: number;
  estimatedRentIndex: number; // relative index 100 = baseline
  notes: string;
}

export interface InflationDataPoint {
  period: string;
  generalInflationPercent: number;
  foodInflationPercent: number;
  sugarFlourIndexPercent: number;
}

export interface OpenDataset {
  id: string;
  slug: string;
  title: string;
  description: string;
  source: DatasetSource;
  regions?: RegionDataPoint[];
  inflationSeries?: InflationDataPoint[];
  limitations: string[];
}

export interface DataChallengeOption {
  id: string;
  label: string;
  description: string;
  feedback: string;
  pros: string[];
  blindSpots: string[];
  competencyScores: {
    competencyId: CompetencyId;
    earned: number;
    available: number;
    reason: string;
  }[];
}

export interface DataChallenge {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  question: string;
  context: string;
  datasetId: string;
  missingInformationPrompt: string;
  missingInfoChecklist: { id: string; label: string; explanation: string }[];
  options: DataChallengeOption[];
  educationalTakeaway: string;
  relatedTopicIds: string[];
  estimatedMinutes: number;
}
