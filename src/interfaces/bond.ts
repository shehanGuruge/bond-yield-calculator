export interface Bond {
    faceValue: number;
    couponRate: number;
    couponFrequency: 'annual' | 'semi-annual';
    maturityYears: number;
    currentPrice: number;
}

