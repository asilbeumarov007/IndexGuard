import type {
  MetricDelta,
  Simulation,
  SimulationAttempt,
  SimulationMetrics,
} from "@/types/simulation";

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function applyMetricDeltas(
  current: SimulationMetrics,
  deltas: MetricDelta
): SimulationMetrics {
  return {
    capitalMillionUzs: Math.max(
      0,
      Math.round((current.capitalMillionUzs + (deltas.capitalMillionUzs ?? 0)) * 10) / 10
    ),
    monthlyProfitMillionUzs:
      Math.round((current.monthlyProfitMillionUzs + (deltas.monthlyProfitMillionUzs ?? 0)) * 10) /
      10,
    capacityPercent: clamp(
      Math.round(current.capacityPercent + (deltas.capacityPercent ?? 0)),
      10,
      120
    ),
    qualityScore: clamp(Math.round(current.qualityScore + (deltas.qualityScore ?? 0)), 0, 100),
    employeeSatisfaction: clamp(
      Math.round(current.employeeSatisfaction + (deltas.employeeSatisfaction ?? 0)),
      0,
      100
    ),
    riskLevel: clamp(Math.round(current.riskLevel + (deltas.riskLevel ?? 0)), 0, 100),
    operationalReadiness: clamp(
      Math.round(current.operationalReadiness + (deltas.operationalReadiness ?? 0)),
      0,
      100
    ),
  };
}

export function createInitialAttempt(simulation: Simulation): SimulationAttempt {
  return {
    simulationId: simulation.id,
    startedAt: new Date().toISOString(),
    currentStepIndex: 0,
    metrics: { ...simulation.initialMetrics },
    decisions: [],
    isCompleted: false,
  };
}

export function submitSimulationDecision(
  attempt: SimulationAttempt,
  simulation: Simulation,
  params: {
    stepId: string;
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
  }
): SimulationAttempt {
  // Prevent duplicate scoring for the same step
  if (attempt.decisions.some((d) => d.stepId === params.stepId)) {
    return attempt;
  }

  const step = simulation.steps.find((s) => s.id === params.stepId);
  if (!step) return attempt;

  const option = step.options.find((o) => o.id === params.optionId);
  if (!option) return attempt;

  const metricsBefore = { ...attempt.metrics };
  const metricsAfter = applyMetricDeltas(metricsBefore, option.deltas);

  const newDecisions = [
    ...attempt.decisions,
    {
      stepId: step.id,
      stepOrder: step.order,
      optionId: option.id,
      selectedRegionId: params.selectedRegionId,
      missingDataSelected: params.missingDataSelected,
      reasoningNote: params.reasoningNote,
      calculatorInputs: params.calculatorInputs,
      metricsBefore,
      metricsAfter,
      timestamp: new Date().toISOString(),
    },
  ];

  const isCompleted = newDecisions.length >= simulation.steps.length;

  return {
    ...attempt,
    metrics: metricsAfter,
    decisions: newDecisions,
    isCompleted,
    completedAt: isCompleted ? new Date().toISOString() : undefined,
  };
}
