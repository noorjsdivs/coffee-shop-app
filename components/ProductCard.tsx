import React from 'react';
import { View, Image, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from './Typography';

interface ProductCardProps {
  title: string;
  subtitle: string;
  price: number;
  rating: number;
  imageUrl: any;
  onPress: () => void;
  onAdd: () => void;
}

export const ProductCard = ({ title, subtitle, price, rating, imageUrl, onPress, onAdd }: ProductCardProps) => {
  return (
    <TouchableOpacity 
      className="bg-white p-3 rounded-3xl w-[48%] mb-4 shadow-sm"
      onPress={onPress}
      activeOpacity={0.9}
    >
      <View className="relative w-full h-36 rounded-2xl overflow-hidden mb-3">
        <Image source={imageUrl} className="w-full h-full" resizeMode="cover" />
        <View className="absolute top-0 right-0 bg-black/50 px-2 py-1 flex-row items-center rounded-bl-xl">
          <Ionicons name="star" size={12} color="#D7A47A" />
          <Typography className="text-white text-xs ml-1 font-sora_600SemiBold">{rating}</Typography>
        </View>
      </View>
      
      <Typography className="font-sora_600SemiBold text-lg text-dark mb-1">{title}</Typography>
      <Typography className="text-sm text-gray-400 mb-3">{subtitle}</Typography>
      
      <View className="flex-row items-center justify-between">
        <Typography className="font-sora_600SemiBold text-lg text-dark">${price.toFixed(2)}</Typography>
        <TouchableOpacity 
          className="bg-primary w-8 h-8 rounded-full items-center justify-center"
          onPress={onAdd}
        >
          <Ionicons name="add" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};
