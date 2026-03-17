import { Bond } from '../interfaces';

export const calculateTotalInterestEarned = (bond: Bond): number => {
    const periodsPerYear = bond.couponFrequency === 'semi-annual' ? 2 : 1;
    const totalPeriods = bond.maturityYears * periodsPerYear;
    const couponPerPeriod = (bond.faceValue * (bond.couponRate / 100)) / periodsPerYear;
    return totalPeriods * couponPerPeriod;
};
