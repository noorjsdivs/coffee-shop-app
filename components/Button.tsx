import React from 'react';
import { TouchableOpacity, Text, TouchableOpacityProps, ActivityIndicator } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  isLoading?: boolean;
  textStyle?: any;
}

export const Button = ({ title, isLoading, className, style, textStyle, ...props }: ButtonProps) => {
  return (
    <TouchableOpacity 
      className={`bg-primary py-4 rounded-2xl items-center justify-center ${className}`} 
      style={style}
      activeOpacity={0.8}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text className="text-white font-sora_600SemiBold text-lg" style={textStyle}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};
