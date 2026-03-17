import React, { createContext, useContext, useState } from 'react';
import { View } from 'react-native';

interface AccordionContextType {
    openItems: string[];
    toggle: (id: string) => void;
    isOpen: (id: string) => boolean;
}

const AccordionContext = createContext<AccordionContextType | null>(null);

export const useAccordion = () => {
    const context = useContext(AccordionContext);
    if (!context) throw new Error('useAccordion must be used within Accordion');
    return context;
};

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