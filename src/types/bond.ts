export interface Bond {
    faceValue: number;
    couponRate: number;
    couponFrequency: 'annual' | 'semi-annual';
    maturityYears: number;
    currentPrice: number;
}

export interface BondCalculationResult {
    ytm: number;
    currentYield: number;
    totalInterestEarned: number;
    isPremium: boolean;
    isDiscount: boolean;
}

export interface BondCashFlowRow {
    period: number;
    paymentDate: string;
    couponPayment: number;
    cumulativeInterest: number;
    remainingPrincipal: number;
}