import { Bond, BondCalculationResult } from '../interfaces';

import { calculateCurrentYield } from './calculateCurrentYield';
import { calculateTotalInterestEarned } from './calculateTotalInterestEarned';
import { calculateYTM } from './calculateYTM';

export const calculateBondResults = (bond: Bond): BondCalculationResult => {
    const ytm = calculateYTM(bond);
    const currentYield = calculateCurrentYield(bond);
    const totalInterestEarned = calculateTotalInterestEarned(bond);
    const isPremium = bond.currentPrice > bond.faceValue;
    const isDiscount = bond.currentPrice < bond.faceValue;

    return {
        ytm,
        currentYield,
        totalInterestEarned,
        isPremium,
        isDiscount,
    };
};
