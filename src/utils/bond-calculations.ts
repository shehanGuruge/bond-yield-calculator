import { Bond, BondCalculationResult, BondCashFlowRow } from '../interfaces';

const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0];
};

export const calculateYTM = (bond: Bond): number => {
    const { faceValue, couponRate, couponFrequency, maturityYears, currentPrice } = bond;
    const isSemi = couponFrequency === 'semi-annual';
    const periods = maturityYears * (isSemi ? 2 : 1);
    const couponPerPeriod = faceValue * (couponRate / 100) / (isSemi ? 2 : 1);

    let y = 0.05; // initial guess for annual YTM
    const tolerance = 1e-6;
    const maxIter = 100;

    for (let iter = 0; iter < maxIter; iter++) {
        const discountRate = isSemi ? y / 2 : y;
        let pv = 0;
        let pvDeriv = 0;

        for (let t = 1; t <= periods; t++) {
            const factor = Math.pow(1 + discountRate, t);
            pv += couponPerPeriod / factor;
            pvDeriv -= t * couponPerPeriod / Math.pow(1 + discountRate, t + 1);
        }

        const factorN = Math.pow(1 + discountRate, periods);
        pv += faceValue / factorN;
        pvDeriv -= periods * faceValue / Math.pow(1 + discountRate, periods + 1);

        const f = currentPrice - pv;
        const fPrime = isSemi ? -pvDeriv * 0.5 : -pvDeriv;

        if (Math.abs(f) < tolerance) break;

        y -= f / fPrime;
        if (y < 0) y = 0.001;
    }

    return y;
};

export const calculateCurrentYield = (bond: Bond): number => {
    const annualCoupon = bond.faceValue * bond.couponRate;
    return annualCoupon / bond.currentPrice;
};

export const calculateTotalInterestEarned = (bond: Bond): number => {
    const periods = bond.maturityYears * (bond.couponFrequency === 'semi-annual' ? 2 : 1);
    const couponPerPeriod = bond.faceValue * bond.couponRate / (bond.couponFrequency === 'semi-annual' ? 2 : 1);
    return periods * couponPerPeriod;
};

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

export const generateBondCashFlowSchedule = (bond: Bond, startDate: Date = new Date()): BondCashFlowRow[] => {
    const periodsPerYear = bond.couponFrequency === 'semi-annual' ? 2 : 1;
    const totalPeriods = bond.maturityYears * periodsPerYear;
    const couponPayment = (bond.faceValue * (bond.couponRate / 100)) / periodsPerYear;
    const monthsPerPeriod = bond.couponFrequency === 'semi-annual' ? 6 : 12;

    let cumulativeInterest = 0;

    return Array.from({ length: totalPeriods }, (_, index) => {
        const period = index + 1;
        cumulativeInterest += couponPayment;

        const paymentDate = new Date(startDate);
        paymentDate.setMonth(startDate.getMonth() + (period * monthsPerPeriod));

        return {
            period,
            paymentDate: formatDate(paymentDate),
            couponPayment,
            cumulativeInterest,
            remainingPrincipal: period === totalPeriods ? 0 : bond.faceValue,
        };
    });
};