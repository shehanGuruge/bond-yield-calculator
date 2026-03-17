import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface SegmentedControlOption {
    label: string;
    value: string;
}

interface SegmentedControlProps {
    label?: string;
    options: SegmentedControlOption[];
    value: string;
    onValueChange: (value: string) => void;
    error?: string;
}

const SegmentedControl = ({ label, options, value, onValueChange, error }: SegmentedControlProps) => (
    <View className="mb-4">
        {label && <Text className="mb-2 text-base">{label}</Text>}
        <View className="flex-row overflow-hidden rounded-lg border border-gray-300">
            {options.map((option, index) => {
                const isSelected = option.value === value;
                const isLast = index === options.length - 1;

                return (
                    <TouchableOpacity
                        key={option.value}
                        className={`items-center py-3 flex-1 ${isSelected ? 'bg-gray-300' : 'bg-white'} ${isLast ? '' : 'border-r border-gray-300'}`}
                        onPress={() => onValueChange(option.value)}
                        activeOpacity={0.8}
                    >
                        <Text className={`${isSelected ? 'font-semibold text-black' : 'text-gray-700'}`}>
                            {option.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
        {error && <Text className="mt-2 text-red-500">{error}</Text>}
    </View>
);

export default SegmentedControl;