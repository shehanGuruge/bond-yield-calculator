import { Bond } from '../interfaces';

export const calculateCurrentYield = (bond: Bond): number => {
    const annualCoupon = bond.faceValue * (bond.couponRate / 100);
    return annualCoupon / bond.currentPrice;
};
