import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

interface ButtonProps {
    title: string;
    onPress: () => void;
    disabled?: boolean;
}

const Button = ({ title, onPress, disabled = false }: ButtonProps) => (
    <TouchableOpacity
        className={`bg-blue-500 rounded-lg p-3 ${disabled ? 'opacity-50' : ''}`}
        onPress={onPress}
        disabled={disabled}
    >
        <Text className="text-white text-center font-semibold">{title}</Text>
    </TouchableOpacity>
);

export default Button;