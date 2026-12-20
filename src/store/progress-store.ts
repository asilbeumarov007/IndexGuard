"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  Bookmark,
  CompletedChallenge,
  ScoreEvidence,
  UserPreferences,
} from "@/types/progress";

interface ProgressState {
  bookmarks: Bookmark[];
  completedContentIds: string[];
  startedContentIds: string[];
  completedCaseIds: string[];
  checkedChecklistIds: Record<string, string[]>;
  completedChallenges: CompletedChallenge[];
  scoreEvidence: ScoreEvidence[];
  preferences: UserPreferences;
  realSnapshot: {
    bookmarks: Bookmark[];
    completedContentIds: string[];
    startedContentIds: string[];
    completedCaseIds: string[];
    checkedChecklistIds: Record<string, string[]>;
    completedChallenges: CompletedChallenge[];
    scoreEvidence: ScoreEvidence[];
  } | null;

  toggleBookmark: (item: Omit<Bookmark, "id" | "savedAt">) => void;
  isBookmarked: (itemSlug: string) => boolean;
  markContentStarted: (contentId: string) => void;
  toggleContentCompleted: (contentId: string) => void;
  markCaseCompleted: (caseId: string) => void;
  toggleChecklistItem: (caseId: string, itemId: string) => void;
  recordChallengeCompletion: (
    completion: CompletedChallenge,
    evidence: Omit<ScoreEvidence, "id" | "recordedAt">[]
  ) => void;
  recordSimulationEvidence: (
    evidence: Omit<ScoreEvidence, "id" | "recordedAt">[]
  ) => void;
  clearSimulationEvidence: (simulationId: string) => void;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  setDemoPersona: (enabled: boolean) => void;
  resetAllProgress: () => void;
}

const DEMO_EVIDENCE: ScoreEvidence[] = [
  {
    id: "demo-ev-1",
    sourceType: "simulation",
    sourceId: "sim-safia-founder",
    stepId: "step-1-capacity",
    competencyId: "operatsion_boshqaruv",
    earned: 10,
    available: 10,
    reason: "Demo: Markazlashgan ishlab chiqarish quvvati kengaytirildi.",
    recordedAt: "2026-12-19T08:00:00.000Z",
  },
  {
    id: "demo-ev-2",
    sourceType: "simulation",
    sourceId: "sim-safia-founder",
    stepId: "step-1-capacity",
    competencyId: "risklarni_baholash",
    earned: 9,
    available: 10,
    reason: "Demo: Kapitalning yarmidan ko‘pi zaxirada saqlandi.",
    recordedAt: "2026-12-19T08:00:00.000Z",
  },
  {
    id: "demo-ev-3",
    sourceType: "simulation",
    sourceId: "sim-safia-founder",
    stepId: "step-2-hr",
    competencyId: "xodimlarni_boshqarish",
    earned: 10,
    available: 10,
    reason: "Demo: Vizual SOP va onboarding joriy qilindi.",
    recordedAt: "2026-12-19T08:03:00.000Z",
  },
  {
    id: "demo-ev-4",
    sourceType: "simulation",
    sourceId: "sim-safia-founder",
    stepId: "step-3-pricing",
    competencyId: "moliyaviy_savodxonlik",
    earned: 5,
    available: 10,
    reason: "Demo: Marja sezgirligini qo‘shimcha mashq qilish tavsiya etiladi.",
    recordedAt: "2026-12-19T08:06:00.000Z",
  },
  {
    id: "demo-ev-5",
    sourceType: "simulation",
    sourceId: "sim-safia-founder",
    stepId: "step-3-pricing",
    competencyId: "marketing",
    earned: 8,
    available: 10,
    reason: "Demo: Narx siyosati bosqichma-bosqich rejalashtirildi.",
    recordedAt: "2026-12-19T08:06:00.000Z",
  },
  {
    id: "demo-ev-6",
    sourceType: "data_challenge",
    sourceId: "ch-hudud-tanlash",
    stepId: "ch-hudud-tanlash",
    competencyId: "bozor_tahlili",
    earned: 9,
    available: 10,
    reason: "Demo: Ko‘p o‘lchovli hudud tahlili bajarildi.",
    recordedAt: "2026-12-19T08:10:00.000Z",
  },
  {
    id: "demo-ev-7",
    sourceType: "data_challenge",
    sourceId: "ch-hudud-tanlash",
    stepId: "ch-hudud-tanlash",
    competencyId: "malumotlar_bilan_ishlash",
    earned: 8,
    available: 10,
    reason: "Demo: Yetishmayotgan ko‘rsatkichlar belgilandi.",
    recordedAt: "2026-12-19T08:10:00.000Z",
  },
  {
    id: "demo-ev-8",
    sourceType: "simulation",
    sourceId: "sim-safia-founder",
    stepId: "step-5-scale",
    competencyId: "strategik_fikrlash",
    earned: 9,
    available: 10,
    reason: "Demo: Barqaror masshtablash strategiyasi tanlandi.",
    recordedAt: "2026-12-19T08:12:00.000Z",
  },
];

const INITIAL_PREFERENCES: UserPreferences = {
  learnerName: "",
  isDemoPersona: false,
  reducedMotion: false,
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      completedContentIds: [],
      startedContentIds: [],
      completedCaseIds: [],
      checkedChecklistIds: {},
      completedChallenges: [],
      scoreEvidence: [],
      preferences: INITIAL_PREFERENCES,
      realSnapshot: null,

      toggleBookmark: (item) =>
        set((state) => {
          const exists = state.bookmarks.some(
            (b) => b.itemSlug === item.itemSlug && b.itemType === item.itemType
          );
          if (exists) {
            return {
              bookmarks: state.bookmarks.filter(
                (b) => !(b.itemSlug === item.itemSlug && b.itemType === item.itemType)
              ),
            };
          }
          return {
            bookmarks: [
              {
                ...item,
                id: `${item.itemType}-${item.itemSlug}`,
                savedAt: new Date().toISOString(),
              },
              ...state.bookmarks,
            ],
          };
        }),

      isBookmarked: (itemSlug) => get().bookmarks.some((b) => b.itemSlug === itemSlug),

      markContentStarted: (contentId) =>
        set((state) =>
          state.startedContentIds.includes(contentId)
            ? state
            : { startedContentIds: [contentId, ...state.startedContentIds] }
        ),

      toggleContentCompleted: (contentId) =>
        set((state) => {
          const isDone = state.completedContentIds.includes(contentId);
          return {
            completedContentIds: isDone
              ? state.completedContentIds.filter((id) => id !== contentId)
              : [...state.completedContentIds, contentId],
            startedContentIds: state.startedContentIds.includes(contentId)
              ? state.startedContentIds
              : [contentId, ...state.startedContentIds],
          };
        }),

      markCaseCompleted: (caseId) =>
        set((state) =>
          state.completedCaseIds.includes(caseId)
            ? state
            : { completedCaseIds: [...state.completedCaseIds, caseId] }
        ),

      toggleChecklistItem: (caseId, itemId) =>
        set((state) => {
          const current = state.checkedChecklistIds[caseId] ?? [];
          const next = current.includes(itemId)
            ? current.filter((id) => id !== itemId)
            : [...current, itemId];
          return {
            checkedChecklistIds: {
              ...state.checkedChecklistIds,
              [caseId]: next,
            },
          };
        }),

      recordChallengeCompletion: (completion, evidence) =>
        set((state) => {
          const filteredChallenges = state.completedChallenges.filter(
            (c) => c.challengeId !== completion.challengeId
          );
          const filteredEvidence = state.scoreEvidence.filter(
            (e) =>
              !(e.sourceType === "data_challenge" && e.sourceId === completion.challengeId)
          );
          const newEvidence: ScoreEvidence[] = evidence.map((ev, idx) => ({
            ...ev,
            id: `dc-${completion.challengeId}-${ev.competencyId}-${idx}`,
            recordedAt: new Date().toISOString(),
          }));
          return {
            completedChallenges: [completion, ...filteredChallenges],
            scoreEvidence: [...filteredEvidence, ...newEvidence],
          };
        }),

      recordSimulationEvidence: (evidence) =>
        set((state) => {
          const incomingKeys = new Set(
            evidence.map((e) => `${e.sourceId}:${e.stepId}:${e.competencyId}`)
          );
          const kept = state.scoreEvidence.filter(
            (e) => !incomingKeys.has(`${e.sourceId}:${e.stepId}:${e.competencyId}`)
          );
          const added: ScoreEvidence[] = evidence.map((ev) => ({
            ...ev,
            id: `sim-${ev.sourceId}-${ev.stepId}-${ev.competencyId}`,
            recordedAt: new Date().toISOString(),
          }));
          return { scoreEvidence: [...kept, ...added] };
        }),

      clearSimulationEvidence: (simulationId) =>
        set((state) => ({
          scoreEvidence: state.scoreEvidence.filter(
            (e) => !(e.sourceType === "simulation" && e.sourceId === simulationId)
          ),
        })),

      updatePreferences: (patch) =>
        set((state) => ({
          preferences: { ...state.preferences, ...patch },
        })),

      setDemoPersona: (enabled) =>
        set((state) => {
          if (enabled && !state.preferences.isDemoPersona) {
            return {
              realSnapshot: {
                bookmarks: state.bookmarks,
                completedContentIds: state.completedContentIds,
                startedContentIds: state.startedContentIds,
                completedCaseIds: state.completedCaseIds,
                checkedChecklistIds: state.checkedChecklistIds,
                completedChallenges: state.completedChallenges,
                scoreEvidence: state.scoreEvidence,
              },
              bookmarks: [
                {
                  id: "case-safia",
                  itemType: "case",
                  itemSlug: "safia",
                  title: "Safia: oilaviy biznesdan yirik tarmoqqacha",
                  savedAt: "2026-12-19T08:00:00.000Z",
                },
                {
                  id: "content-tannarx",
                  itemType: "content",
                  itemSlug: "tannarx",
                  title: "Tannarxni to‘g‘ri hisoblash: yashirin xarajatlar qayerda?",
                  savedAt: "2026-12-19T08:02:00.000Z",
                },
              ],
              completedContentIds: [
                "lesson-tushum-va-foyda",
                "lesson-operatsion-jarayon",
                "lesson-xodimlarni-oqitish",
              ],
              startedContentIds: [
                "lesson-tannarx",
                "lesson-zararsizlik-nuqtasi",
                "lesson-tushum-va-foyda",
              ],
              completedCaseIds: ["case-safia"],
              completedChallenges: [
                {
                  challengeId: "ch-hudud-tanlash",
                  selectedOptionId: "opt-b",
                  selectedMissingInfo: ["m-rent", "m-traffic"],
                  completedAt: "2026-12-19T08:10:00.000Z",
                },
              ],
              scoreEvidence: DEMO_EVIDENCE,
              preferences: {
                ...state.preferences,
                isDemoPersona: true,
                learnerName: "Demo profil",
              },
            };
          }

          if (!enabled && state.preferences.isDemoPersona) {
            const snap = state.realSnapshot;
            return {
              bookmarks: snap?.bookmarks ?? [],
              completedContentIds: snap?.completedContentIds ?? [],
              startedContentIds: snap?.startedContentIds ?? [],
              completedCaseIds: snap?.completedCaseIds ?? [],
              checkedChecklistIds: snap?.checkedChecklistIds ?? {},
              completedChallenges: snap?.completedChallenges ?? [],
              scoreEvidence: snap?.scoreEvidence ?? [],
              realSnapshot: null,
              preferences: {
                ...state.preferences,
                isDemoPersona: false,
                learnerName: "",
              },
            };
          }

          return state;
        }),

      resetAllProgress: () =>
        set({
          bookmarks: [],
          completedContentIds: [],
          startedContentIds: [],
          completedCaseIds: [],
          checkedChecklistIds: {},
          completedChallenges: [],
          scoreEvidence: [],
          realSnapshot: null,
          preferences: INITIAL_PREFERENCES,
        }),
    }),
    {
      name: "negiz-progress-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);
