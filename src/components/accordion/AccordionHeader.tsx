import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAccordion } from './AccordionContext';

interface AccordionHeaderProps {
    id: string;
    children: React.ReactNode;
}

const AccordionHeader = ({ id, children }: AccordionHeaderProps) => {
    const { isOpen, toggle } = useAccordion();
    const isExpanded = isOpen(id);

    return (
        <TouchableOpacity className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4" onPress={() => toggle(id)}>
            <View className="flex-row items-center justify-between gap-3">
                <View className="flex-1">{children}</View>
                <Text className="text-lg font-semibold text-slate-500">{isExpanded ? '-' : '+'}</Text>
            </View>
        </TouchableOpacity>
    );
};

export default AccordionHeader;