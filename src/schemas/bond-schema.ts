import { z } from 'zod';

import { Bond } from '../interfaces';

const positiveNumberString = (fieldName: string) => z.string()
    .trim()
    .min(1, `${fieldName} is required`)
    .refine((value) => !Number.isNaN(Number(value)), `${fieldName} must be a valid number`)
    .refine((value) => Number(value) > 0, `${fieldName} must be greater than 0`);

const nonNegativeNumberString = (fieldName: string) => z.string()
    .trim()
    .min(1, `${fieldName} is required`)
    .refine((value) => !Number.isNaN(Number(value)), `${fieldName} must be a valid number`)
    .refine((value) => Number(value) >= 0, `${fieldName} must be 0 or greater`);

export const bondFormSchema = z.object({
    faceValue: positiveNumberString('Face value'),
    couponRate: nonNegativeNumberString('Coupon rate'),
    couponFrequency: z.enum(['annual', 'semi-annual'], {
        error: 'Coupon frequency must be annual or semi-annual',
    }),
    maturityYears: positiveNumberString('Maturity years').refine((value) => Number.isInteger(Number(value)), 'Decimal places are not allowed'),
    currentPrice: positiveNumberString('Current price'),
});

export const bondInputSchema = bondFormSchema.transform((values): Bond => ({
    faceValue: Number(values.faceValue),
    couponRate: Number(values.couponRate),
    couponFrequency: values.couponFrequency,
    maturityYears: Number(values.maturityYears),
    currentPrice: Number(values.currentPrice),
}));

export type BondFormValues = z.infer<typeof bondFormSchema>;
export type BondFormField = keyof BondFormValues;
export type BondFormErrors = Partial<Record<BondFormField | 'general', string>>;

export const defaultBondFormValues: BondFormValues = {
    faceValue: '',
    couponRate: '',
    couponFrequency: 'annual',
    maturityYears: '',
    currentPrice: '',
};