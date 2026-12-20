"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Simulation, SimulationAttempt } from "@/types/simulation";
import { createInitialAttempt, submitSimulationDecision } from "@/lib/simulation/engine";

interface SimulationStoreState {
  attempts: Record<string, SimulationAttempt>;
  ensureAttempt: (simulation: Simulation) => SimulationAttempt;
  submitDecision: (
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
  ) => SimulationAttempt;
  setCurrentStepIndex: (simulationId: string, index: number) => void;
  restartSimulation: (simulation: Simulation) => SimulationAttempt;
  clearAllSimulations: () => void;
}

export const useSimulationStore = create<SimulationStoreState>()(
  persist(
    (set, get) => ({
      attempts: {},

      ensureAttempt: (simulation) => {
        const existing = get().attempts[simulation.id];
        if (existing) return existing;
        const fresh = createInitialAttempt(simulation);
        set((state) => ({
          attempts: { ...state.attempts, [simulation.id]: fresh },
        }));
        return fresh;
      },

      submitDecision: (simulation, params) => {
        const current = get().attempts[simulation.id] ?? createInitialAttempt(simulation);
        const updated = submitSimulationDecision(current, simulation, params);
        set((state) => ({
          attempts: { ...state.attempts, [simulation.id]: updated },
        }));
        return updated;
      },

      setCurrentStepIndex: (simulationId, index) =>
        set((state) => {
          const current = state.attempts[simulationId];
          if (!current) return state;
          return {
            attempts: {
              ...state.attempts,
              [simulationId]: { ...current, currentStepIndex: Math.max(0, index) },
            },
          };
        }),

      restartSimulation: (simulation) => {
        const fresh = createInitialAttempt(simulation);
        set((state) => ({
          attempts: { ...state.attempts, [simulation.id]: fresh },
        }));
        return fresh;
      },

      clearAllSimulations: () => set({ attempts: {} }),
    }),
    {
      name: "negiz-simulations-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);
