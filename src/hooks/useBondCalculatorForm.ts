import { useState } from 'react';
import { BondCalculationResult, BondCashFlowRow } from '../interfaces';
import { BondFormErrors, BondFormField, BondFormValues, bondFormSchema, bondInputSchema, defaultBondFormValues } from '../schemas';
import { calculateBondResults, generateBondCashFlowSchedule } from '../utils';
import { mapZodErrors } from '../utils/mapZodErrors';


export const useBondCalculatorForm = () => {
    const [values, setValues] = useState<BondFormValues>(defaultBondFormValues);
    const [errors, setErrors] = useState<BondFormErrors>({});
    const [results, setResults] = useState<BondCalculationResult | null>(null);
    const [cashFlowRows, setCashFlowRows] = useState<BondCashFlowRow[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const updateField = (field: BondFormField, value: string) => {
        setValues((previousValues) => ({ ...previousValues, [field]: value }));
        setErrors((previousErrors) => ({
            ...previousErrors,
            [field]: undefined,
            general: undefined,
        }));
    };

    const validate = (): boolean => {
        const validationResult = bondFormSchema.safeParse(values);

        if (!validationResult.success) {
            setErrors(mapZodErrors(validationResult.error));
            setResults(null);
            return false;
        }

        setErrors({});
        return true;
    };

    const handleCalculate = () => {
        const validationResult = bondFormSchema.safeParse(values);

        if (!validationResult.success) {
            setErrors(mapZodErrors(validationResult.error));
            setResults(null);
            setCashFlowRows([]);
            return;
        }

        const parsedBond = bondInputSchema.parse(validationResult.data);

        setIsLoading(true);

        try {
            const nextResults = calculateBondResults(parsedBond);
            const nextCashFlowRows = generateBondCashFlowSchedule(parsedBond);
            setResults(nextResults);
            setCashFlowRows(nextCashFlowRows);
            setErrors({});
        } catch {
            setResults(null);
            setCashFlowRows([]);
            setErrors({ general: 'Unable to calculate bond results.' });
        } finally {
            setIsLoading(false);
        }
    };

    return {
        values,
        errors,
        results,
        cashFlowRows,
        isLoading,
        updateField,
        validate,
        handleCalculate,
    };
};