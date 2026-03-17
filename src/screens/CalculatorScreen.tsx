import React from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Button, CashFlowTable, InputField, ResultAccordion, SegmentedControl } from '../components';
import { useBondCalculatorForm } from '../hooks';

const CalculatorScreen = () => {
    const { values, errors, results, cashFlowRows, isLoading, updateField, handleCalculate } = useBondCalculatorForm();

    return (
        <ScrollView className="flex-1 p-4 bg-white">
            <Text className="text-2xl font-bold mb-4">Bond Yield Calculator</Text>
            <InputField
                placeholder="Face Value"
                value={values.faceValue}
                onChangeText={(text) => updateField('faceValue', text)}
                keyboardType="numeric"
                error={errors.faceValue}
            />
            <InputField
                placeholder="Coupon Rate (%)"
                value={values.couponRate}
                onChangeText={(text) => updateField('couponRate', text)}
                keyboardType="numeric"
                error={errors.couponRate}
            />
            <SegmentedControl
                label="Coupon Frequency"
                options={[
                    { label: 'Annual', value: 'annual' },
                    { label: 'Semi-annual', value: 'semi-annual' },
                ]}
                value={values.couponFrequency}
                onValueChange={(nextValue) => updateField('couponFrequency', nextValue)}
                error={errors.couponFrequency}
            />
            <InputField
                placeholder="Maturity Years"
                value={values.maturityYears}
                onChangeText={(text) => updateField('maturityYears', text)}
                keyboardType="numeric"
                error={errors.maturityYears}
            />
            <InputField
                placeholder="Current Price"
                value={values.currentPrice}
                onChangeText={(text) => updateField('currentPrice', text)}
                keyboardType="numeric"
                error={errors.currentPrice}
            />
            <Button title={isLoading ? "Calculating..." : "Calculate"} onPress={handleCalculate} disabled={isLoading} />
            {errors.general && <Text className="text-red-500 mt-4">{errors.general}</Text>}
            <View className='h-4' />
            {results && <ResultAccordion results={results} />}
            {cashFlowRows.length > 0 && <CashFlowTable rows={cashFlowRows} />}
        </ScrollView>
    );
};

export default CalculatorScreen;