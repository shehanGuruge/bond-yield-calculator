import React from 'react';
import { Text, View } from 'react-native';

import { BondCalculationResult } from '../../interfaces';
import Accordion from '../accordion/Accordion';
import AccordionContent from '../accordion/AccordionContent';
import AccordionHeader from '../accordion/AccordionHeader';
import AccordionItem from '../accordion/AccordionItem';

interface ResultAccordionProps {
    results: BondCalculationResult;
}

const formatPercentage = (value: number) => `${(value * 100).toFixed(2)}%`;

const formatTradingIndicator = ({ isPremium, isDiscount }: BondCalculationResult) => {
    if (isPremium) {
        return 'Trading above face value (premium)';
    }

    if (isDiscount) {
        return 'Trading below face value (discount)';
    }

    return 'Trading at face value (par)';
};

const ResultAccordion = ({ results }: ResultAccordionProps) => {
    return (
        <Accordion>
            <AccordionItem id="bond-results">
                <AccordionHeader id="bond-results">
                    <View>
                        <Text className="text-lg font-semibold text-slate-900">Bond Results</Text>
                        <Text className="mt-1 text-sm text-slate-500">Expand to review yield and pricing metrics.</Text>
                    </View>
                </AccordionHeader>
                <AccordionContent id="bond-results">
                    <View className="mt-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                        <View className="border-b border-slate-100 py-3">
                            <Text className="text-xs uppercase tracking-wide text-slate-500">Current yield</Text>
                            <Text className="mt-1 text-base font-semibold text-slate-900">{formatPercentage(results.currentYield)}</Text>
                        </View>
                        <View className="border-b border-slate-100 py-3">
                            <Text className="text-xs uppercase tracking-wide text-slate-500">Yield to maturity (YTM)</Text>
                            <Text className="mt-1 text-base font-semibold text-slate-900">{formatPercentage(results.ytm)}</Text>
                        </View>
                        <View className="border-b border-slate-100 py-3">
                            <Text className="text-xs uppercase tracking-wide text-slate-500">Total interest earned</Text>
                            <Text className="mt-1 text-base font-semibold text-slate-900">{results.totalInterestEarned.toFixed(2)}</Text>
                        </View>
                        <View className="py-3">
                            <Text className="text-xs uppercase tracking-wide text-slate-500">Premium or discount</Text>
                            <Text className="mt-1 text-base font-semibold text-slate-900">{formatTradingIndicator(results)}</Text>
                        </View>
                    </View>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
};

export default ResultAccordion;