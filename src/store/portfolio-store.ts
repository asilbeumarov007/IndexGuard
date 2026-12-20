import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { IndexCurrency } from "@/lib/opendata/cbu-stat";

export interface ContractItem {
  id: string;
  contractNumber: string;
  counterpartyName: string;
  counterpartyStir: string;
  sector: string;
  contractAmountUzs: number;
  startDate: string; // YYYY-MM-DD
  baseMarginPct: number;
  minSafeMarginPct: number;
  currency: IndexCurrency;
  fxSharePct: number;
  localCpiSharePct: number;
  signedDocId?: string;
  signedVerifyPath?: string;
  signedAt?: string;
}

export const INITIAL_CONTRACTS: ContractItem[] = [
  {
    id: "ctr-build-402",
    contractNumber: "SH-2025/402",
    counterpartyName: "“Tashkent Build Trade” MChJ",
    counterpartyStir: "305841920",
    sector: "Qurilish materiallari",
    contractAmountUzs: 1_000_000_000,
    startDate: "2025-12-19",
    baseMarginPct: 18,
    minSafeMarginPct: 12,
    currency: "CNY",
    fxSharePct: 60,
    localCpiSharePct: 40,
  },
  {
    id: "ctr-agro-118",
    contractNumber: "SH-2025/118",
    counterpartyName: "“Samarkand Agro Tech” XK",
    counterpartyStir: "307119405",
    sector: "Qishloq xo‘jaligi uskunalari",
    contractAmountUzs: 520_000_000,
    startDate: "2025-06-20",
    baseMarginPct: 20,
    minSafeMarginPct: 14,
    currency: "USD",
    fxSharePct: 70,
    localCpiSharePct: 30,
  },
  {
    id: "ctr-med-209",
    contractNumber: "SH-2026/089",
    counterpartyName: "“MedLine Diagnostic” MChJ",
    counterpartyStir: "309442118",
    sector: "Tibbiy texnika",
    contractAmountUzs: 780_000_000,
    startDate: "2026-02-15",
    baseMarginPct: 22,
    minSafeMarginPct: 15,
    currency: "EUR",
    fxSharePct: 75,
    localCpiSharePct: 25,
  },
  {
    id: "ctr-tex-304",
    contractNumber: "SH-2026/304",
    counterpartyName: "“Fergana Textile Supply” MChJ",
    counterpartyStir: "302775614",
    sector: "Tekstil xomashyosi",
    contractAmountUzs: 350_000_000,
    startDate: "2026-04-10",
    baseMarginPct: 16,
    minSafeMarginPct: 11,
    currency: "TRY",
    fxSharePct: 50,
    localCpiSharePct: 50,
  },
];

interface PortfolioState {
  contracts: ContractItem[];
  addContract: (contract: Omit<ContractItem, "id">) => ContractItem;
  removeContract: (id: string) => void;
  markContractSigned: (id: string, docId: string, verifyPath: string, issuedAt: string) => void;
  resetDemoContracts: () => void;
}

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      contracts: INITIAL_CONTRACTS,
      addContract: (input) => {
        const newItem: ContractItem = {
          ...input,
          id: `ctr-${Date.now().toString(36)}`,
        };
        set((state) => ({ contracts: [newItem, ...state.contracts] }));
        return newItem;
      },
      removeContract: (id) =>
        set((state) => ({
          contracts: state.contracts.filter((c) => c.id !== id),
        })),
      markContractSigned: (id, docId, verifyPath, issuedAt) =>
        set((state) => ({
          contracts: state.contracts.map((c) =>
            c.id === id
              ? {
                  ...c,
                  signedDocId: docId,
                  signedVerifyPath: verifyPath,
                  signedAt: issuedAt,
                }
              : c
          ),
        })),
      resetDemoContracts: () => set({ contracts: INITIAL_CONTRACTS }),
    }),
    {
      name: "indexguard-portfolio-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);
