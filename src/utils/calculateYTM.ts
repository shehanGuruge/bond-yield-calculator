import { Bond } from '../interfaces';

// Newton-Raphson iteration to solve for yield to maturity
export const calculateYTM = (bond: Bond): number => {
    const { faceValue, couponRate, couponFrequency, maturityYears, currentPrice } = bond;
    const isSemi = couponFrequency === 'semi-annual';
    const periods = maturityYears * (isSemi ? 2 : 1);
    const couponPerPeriod = faceValue * (couponRate / 100) / (isSemi ? 2 : 1);

    let y = 0.05;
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
