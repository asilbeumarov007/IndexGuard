import { describe, expect, it } from "vitest";
import {
  applyCostInflation,
  calculateFinancials,
} from "@/lib/calculations/financial";
import {
  createInitialAttempt,
  submitSimulationDecision,
} from "@/lib/simulation/engine";
import { SAFIA_FOUNDER_SIMULATION } from "@/data/simulations/safia-founder";
import {
  calculateCompetencyResults,
  getStrongestCompetencies,
} from "@/lib/scoring/competencies";
import { COMPETENCIES } from "@/data/topics";
import { matchProblemTopics, normalizeUzbekText } from "@/lib/search/normalize";

describe("Financial calculations", () => {
  it("calculates baseline educational example accurately", () => {
    const res = calculateFinancials({
      sellingPrice: 20000,
      variableCostPerUnit: 12000,
      fixedCosts: 40000000,
      salesVolume: 6000,
    });

    expect(res.revenue).toBe(120000000);
    expect(res.totalVariableCost).toBe(72000000);
    expect(res.contributionPerUnit).toBe(8000);
    expect(res.operatingProfit).toBe(8000000);
    expect(res.breakEvenUnits).toBe(5000);
    expect(res.isBreakEvenAchievable).toBe(true);
    expect(res.markupPercent).toBeCloseTo(66.67, 1);
  });

  it("handles +15% variable cost inflation accurately", () => {
    const inflated = applyCostInflation(
      {
        sellingPrice: 20000,
        variableCostPerUnit: 12000,
        fixedCosts: 40000000,
        salesVolume: 6000,
      },
      15
    );
    expect(inflated.variableCostPerUnit).toBe(13800);

    const res = calculateFinancials(inflated);
    expect(res.contributionPerUnit).toBe(6200);
    expect(res.operatingProfit).toBe(-2800000);
    expect(res.breakEvenUnits).toBe(6452);
  });

  it("marks break-even unachievable when contribution margin <= 0", () => {
    const res = calculateFinancials({
      sellingPrice: 10000,
      variableCostPerUnit: 12000,
      fixedCosts: 40000000,
      salesVolume: 1000,
    });
    expect(res.isBreakEvenAchievable).toBe(false);
    expect(res.breakEvenUnits).toBeNull();
  });

  it("reports validation errors for negative inputs without crashing", () => {
    const res = calculateFinancials({
      sellingPrice: -100,
      variableCostPerUnit: 0,
      fixedCosts: 1000,
      salesVolume: 0,
    });
    expect(res.validationErrors.length).toBeGreaterThan(0);
    expect(res.revenue).toBe(0);
  });
});

describe("Simulation engine", () => {
  it("prevents duplicate scoring for the same decision step", () => {
    const initial = createInitialAttempt(SAFIA_FOUNDER_SIMULATION);
    const once = submitSimulationDecision(initial, SAFIA_FOUNDER_SIMULATION, {
      stepId: "step-1-capacity",
      optionId: "opt-1b",
    });
    const twice = submitSimulationDecision(once, SAFIA_FOUNDER_SIMULATION, {
      stepId: "step-1-capacity",
      optionId: "opt-1a",
    });

    expect(once.decisions.length).toBe(1);
    expect(twice.decisions.length).toBe(1);
    expect(twice.metrics.capitalMillionUzs).toBe(once.metrics.capitalMillionUzs);
  });

  it("marks attempt completed only after all 5 steps are answered", () => {
    let attempt = createInitialAttempt(SAFIA_FOUNDER_SIMULATION);
    for (const step of SAFIA_FOUNDER_SIMULATION.steps) {
      attempt = submitSimulationDecision(attempt, SAFIA_FOUNDER_SIMULATION, {
        stepId: step.id,
        optionId: step.options[1]?.id ?? step.options[0].id,
      });
    }
    expect(attempt.decisions.length).toBe(5);
    expect(attempt.isCompleted).toBe(true);
    expect(attempt.completedAt).toBeDefined();
  });
});

describe("Competency scoring", () => {
  it("returns null score when no evidence exists", () => {
    const results = calculateCompetencyResults(COMPETENCIES, []);
    expect(results.every((r) => r.score === null)).toBe(true);
    expect(results.every((r) => r.levelLabel === "Hali baholanmagan")).toBe(true);
  });

  it("computes exact percentage from evidence items", () => {
    const results = calculateCompetencyResults(COMPETENCIES, [
      {
        id: "ev-1",
        sourceType: "simulation",
        sourceId: "sim-1",
        stepId: "s-1",
        competencyId: "moliyaviy_savodxonlik",
        earned: 7,
        available: 10,
        reason: "Test",
        recordedAt: new Date().toISOString(),
      },
      {
        id: "ev-2",
        sourceType: "data_challenge",
        sourceId: "dc-1",
        stepId: "dc-1",
        competencyId: "moliyaviy_savodxonlik",
        earned: 9,
        available: 10,
        reason: "Test 2",
        recordedAt: new Date().toISOString(),
      },
    ]);

    const finance = results.find((r) => r.meta.id === "moliyaviy_savodxonlik");
    expect(finance?.score).toBe(80);
    expect(finance?.evidenceCount).toBe(2);
    expect(getStrongestCompetencies(results, 1)[0]?.meta.id).toBe(
      "moliyaviy_savodxonlik"
    );
  });
});

describe("Uzbek search normalization", () => {
  it("normalizes different apostrophe characters and matches problem phrases", () => {
    expect(normalizeUzbekText("Foyda yo‘q!")).toBe("foyda yoq");
    expect(normalizeUzbekText("Savdo bor lekin foyda yo'q")).toBe(
      "savdo bor lekin foyda yoq"
    );
    const topics = matchProblemTopics("Savdo bor lekin foyda yo‘q");
    expect(topics).toContain("tannarx");
    expect(topics).toContain("foyda-marjasi");
  });
});
