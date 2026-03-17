import React, { useEffect } from 'react';
import { LayoutChangeEvent, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useAccordion } from './AccordionContext';

interface AccordionContentProps {
    id: string;
    children: React.ReactNode;
}

const AccordionContent = ({ id, children }: AccordionContentProps) => {
    const { isOpen } = useAccordion();
    const isExpanded = isOpen(id);
    const height = useSharedValue(0);
    const measuredHeight = useSharedValue(0);

    useEffect(() => {
        height.value = withTiming(isExpanded ? measuredHeight.value : 0, { duration: 220 });
    }, [height, isExpanded, measuredHeight]);

    const handleLayout = (event: LayoutChangeEvent) => {
        measuredHeight.value = event.nativeEvent.layout.height;

        if (isExpanded) {
            height.value = withTiming(measuredHeight.value, { duration: 220 });
        }
    };

    const animatedStyle = useAnimatedStyle(() => ({
        height: height.value,
        overflow: 'hidden',
    }));

    return (
        <Animated.View style={animatedStyle}>
            <View className="absolute left-0 right-0 opacity-0" pointerEvents="none" onLayout={handleLayout}>
                {children}
            </View>
            <View className="px-1 pb-1">{children}</View>
        </Animated.View>
    );
};

export default AccordionContent;