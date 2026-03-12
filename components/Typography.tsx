import React from 'react';
import { Text, TextProps } from 'react-native';

export const Typography = ({ className, style, ...props }: TextProps) => {
  return (
    <Text 
      className={`font-sora text-dark ${className}`} 
      style={style}
      {...props} 
    />
  );
};
