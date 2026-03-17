import { createContext, useContext } from "react";

interface AccordionContextType {
    openItems: string[];
    toggle: (id: string) => void;
    isOpen: (id: string) => boolean;
}

export const AccordionContext = createContext<AccordionContextType | null>(null);

export const useAccordion = () => {
    const context = useContext(AccordionContext);
    if (!context) throw new Error('useAccordion must be used within Accordion');
    return context;
};
