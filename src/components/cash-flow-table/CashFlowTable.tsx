import React from 'react';
import { ScrollView, Text, View } from 'react-native';

import { BondCashFlowRow } from '../../interfaces';

interface CashFlowTableProps {
    rows: BondCashFlowRow[];
}

const formatCurrency = (amount: number): string => {
    return amount.toFixed(2);
};

const CashFlowTable = ({ rows }: CashFlowTableProps) => (
    <View className="mt-4">
        <Text className="mb-2 text-lg font-semibold">Cash Flow Schedule</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="overflow-hidden rounded-lg border border-gray-300">
                <View className="flex-row bg-gray-100">
                    <Text className="w-20 px-3 py-2 font-semibold">Period</Text>
                    <Text className="w-32 px-3 py-2 font-semibold">Payment Date</Text>
                    <Text className="w-36 px-3 py-2 font-semibold">Coupon Payment</Text>
                    <Text className="w-40 px-3 py-2 font-semibold">Cumulative Interest</Text>
                    <Text className="w-40 px-3 py-2 font-semibold">Remaining Principal</Text>
                </View>
                {rows.map((row) => (
                    <View key={`${row.period}-${row.paymentDate}`} className="flex-row border-t border-gray-200 bg-white">
                        <Text className="w-20 px-3 py-2">{row.period}</Text>
                        <Text className="w-32 px-3 py-2">{row.paymentDate}</Text>
                        <Text className="w-36 px-3 py-2">{formatCurrency(row.couponPayment)}</Text>
                        <Text className="w-40 px-3 py-2">{formatCurrency(row.cumulativeInterest)}</Text>
                        <Text className="w-40 px-3 py-2">{formatCurrency(row.remainingPrincipal)}</Text>
                    </View>
                ))}
            </View>
        </ScrollView>
    </View>
);

export default CashFlowTable;