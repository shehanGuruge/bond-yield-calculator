import React from 'react';
import { View } from 'react-native';

interface AccordionItemProps {
    id: string;
    children: React.ReactNode;
}

const AccordionItem = ({ id, children }: AccordionItemProps) => {
    return <View>{children}</View>;
};

export default AccordionItem;