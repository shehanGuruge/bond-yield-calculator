import React, { useState } from 'react';
import { View } from 'react-native';
import { AccordionContext } from './AccordionContext';

interface AccordionProps {
    children: React.ReactNode;
}

const Accordion = ({ children }: AccordionProps) => {
    const [openItems, setOpenItems] = useState<string[]>([]);

    const toggle = (id: string) => {
        setOpenItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const isOpen = (id: string) => openItems.includes(id);

    return (
        <AccordionContext.Provider value={{ openItems, toggle, isOpen }}>
            <View>
                {children}
            </View>
        </AccordionContext.Provider>
    );
};

export default Accordion;