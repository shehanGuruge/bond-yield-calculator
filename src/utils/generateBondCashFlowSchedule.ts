import { Bond, BondCashFlowRow } from '../interfaces';

import { formatDate } from './formatDate';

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
        paymentDate.setMonth(startDate.getMonth() + period * monthsPerPeriod);

        return {
            period,
            paymentDate: formatDate(paymentDate),
            couponPayment,
            cumulativeInterest,
            remainingPrincipal: period === totalPeriods ? 0 : bond.faceValue,
        };
    });
};
