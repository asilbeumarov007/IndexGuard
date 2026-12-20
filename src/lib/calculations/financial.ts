export interface FinancialInputs {
  sellingPrice: number;
  variableCostPerUnit: number;
  fixedCosts: number;
  salesVolume: number;
}

export interface FinancialResult {
  revenue: number;
  totalVariableCost: number;
  contributionPerUnit: number;
  totalContribution: number;
  operatingProfit: number;
  operatingMarginPercent: number | null;
  markupPercent: number | null;
  breakEvenUnits: number | null;
  breakEvenRevenue: number | null;
  isBreakEvenAchievable: boolean;
  breakEvenNote: string;
  validationErrors: string[];
}

export function calculateFinancials(raw: FinancialInputs): FinancialResult {
  const validationErrors: string[] = [];

  const sellingPrice = Number.isFinite(raw.sellingPrice) ? raw.sellingPrice : 0;
  const variableCostPerUnit = Number.isFinite(raw.variableCostPerUnit)
    ? raw.variableCostPerUnit
    : 0;
  const fixedCosts = Number.isFinite(raw.fixedCosts) ? raw.fixedCosts : 0;
  const salesVolume = Number.isFinite(raw.salesVolume) ? raw.salesVolume : 0;

  if (sellingPrice < 0) validationErrors.push("Sotuv narxi manfiy bo‘lishi mumkin emas.");
  if (variableCostPerUnit < 0) validationErrors.push("O‘zgaruvchan tannarx manfiy bo‘lishi mumkin emas.");
  if (fixedCosts < 0) validationErrors.push("Doimiy xarajatlar manfiy bo‘lishi mumkin emas.");
  if (salesVolume < 0) validationErrors.push("Savdo hajmi manfiy bo‘lishi mumkin emas.");

  const safePrice = Math.max(0, sellingPrice);
  const safeVarCost = Math.max(0, variableCostPerUnit);
  const safeFixed = Math.max(0, fixedCosts);
  const safeVolume = Math.max(0, salesVolume);

  const revenue = safePrice * safeVolume;
  const totalVariableCost = safeVarCost * safeVolume;
  const contributionPerUnit = safePrice - safeVarCost;
  const totalContribution = contributionPerUnit * safeVolume;
  const operatingProfit = revenue - totalVariableCost - safeFixed;

  const operatingMarginPercent = revenue > 0 ? (operatingProfit / revenue) * 100 : null;
  const markupPercent = safeVarCost > 0 ? ((safePrice - safeVarCost) / safeVarCost) * 100 : null;

  let breakEvenUnits: number | null = null;
  let breakEvenRevenue: number | null = null;
  let isBreakEvenAchievable = false;
  let breakEvenNote = "";

  if (safeFixed === 0 && contributionPerUnit >= 0) {
    breakEvenUnits = 0;
    breakEvenRevenue = 0;
    isBreakEvenAchievable = true;
    breakEvenNote = "Doimiy xarajatlar nolga teng bo‘lgani uchun har bir sotuv zarar keltirmaydi.";
  } else if (contributionPerUnit <= 0) {
    isBreakEvenAchievable = false;
    breakEvenNote =
      "Sotuv narxi o‘zgaruvchan tannarxdan yuqori emas. Ushbu shartlarda zararsizlik nuqtasiga erishib bo‘lmaydi.";
  } else {
    breakEvenUnits = Math.ceil(safeFixed / contributionPerUnit);
    breakEvenRevenue = breakEvenUnits * safePrice;
    isBreakEvenAchievable = true;
    breakEvenNote = `Doimiy xarajatlarni qoplash uchun oyiga kamida ${breakEvenUnits.toLocaleString("uz-UZ").replace(/,/g, " ")} dona sotish kerak.`;
  }

  return {
    revenue,
    totalVariableCost,
    contributionPerUnit,
    totalContribution,
    operatingProfit,
    operatingMarginPercent,
    markupPercent,
    breakEvenUnits,
    breakEvenRevenue,
    isBreakEvenAchievable,
    breakEvenNote,
    validationErrors,
  };
}

export function applyCostInflation(
  inputs: FinancialInputs,
  inflationPercent: number
): FinancialInputs {
  const safePercent = Number.isFinite(inflationPercent) ? inflationPercent : 0;
  return {
    ...inputs,
    variableCostPerUnit: Math.round(inputs.variableCostPerUnit * (1 + safePercent / 100)),
  };
}
