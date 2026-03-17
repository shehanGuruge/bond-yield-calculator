export interface BondCalculationResult {
    ytm: number;
    currentYield: number;
    totalInterestEarned: number;
    isPremium: boolean;
    isDiscount: boolean;
}
