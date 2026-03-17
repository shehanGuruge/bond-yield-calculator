import { useHeaderHeight } from '@react-navigation/elements';
import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, CashFlowTable, InputField, ResultAccordion, SegmentedControl } from '../components';
import { useBondCalculatorForm } from '../hooks';

const CalculatorScreen = () => {
    const { values, errors, results, cashFlowRows, isLoading, updateField, handleCalculate } = useBondCalculatorForm();
    const headerHeight = useHeaderHeight();
    const { bottom } = useSafeAreaInsets()

    return (
        <KeyboardAvoidingView
            className='flex-1'
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? headerHeight : 0}
        >
            <ScrollView className="flex-1 p-4 bg-white" contentContainerStyle={{ paddingBottom: bottom + 20 }}>
                <InputField
                    title='Face Value *'
                    placeholder="Face Value"
                    value={values.faceValue}
                    onChangeText={(text) => updateField('faceValue', text)}
                    keyboardType="numeric"
                    error={errors.faceValue}
                />
                <InputField
                    title='Coupon Rate (%) *'
                    placeholder="Coupon Rate (%)"
                    value={values.couponRate}
                    onChangeText={(text) => updateField('couponRate', text)}
                    keyboardType="numeric"
                    error={errors.couponRate}
                />
                <SegmentedControl
                    label="Coupon Frequency *"
                    options={[
                        { label: 'Annual', value: 'annual' },
                        { label: 'Semi-annual', value: 'semi-annual' },
                    ]}
                    value={values.couponFrequency}
                    onValueChange={(nextValue) => updateField('couponFrequency', nextValue)}
                    error={errors.couponFrequency}
                />
                <InputField
                    title='Maturity Years *'
                    placeholder="Maturity Years"
                    value={values.maturityYears}
                    onChangeText={(text) => updateField('maturityYears', text)}
                    keyboardType="numeric"
                    error={errors.maturityYears}
                />
                <InputField
                    title='Current Price *'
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
        </KeyboardAvoidingView>

    );
};

export default CalculatorScreen;