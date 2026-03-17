import React from 'react';
import { Text, TextInput } from 'react-native';

interface InputFieldProps {
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    keyboardType?: 'numeric' | 'default';
    error?: string;
    title: string;
}

const InputField = ({ placeholder, value, onChangeText, keyboardType = 'default', error, title }: InputFieldProps) => (
    <>
    <Text className='text-gray-800 mb-[2px]'>{title}</Text>
        <TextInput
            className="border border-gray-300 rounded-lg p-3 mb-2"
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
        />
        {error && <Text className="text-red-500 mt-1 mb-4">{error}</Text>}
    </>
);

export default InputField;