import React, { useState } from 'react';
import { View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../../components/Typography';
import { Button } from '../../components/Button';
import { useStore } from '../../store/useStore';
import Toast from 'react-native-toast-message';

export default function ProductScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [size, setSize] = useState('M');
  const isAuthenticated = useStore(state => state.isAuthenticated);
  const addToCart = useStore(state => state.addToCart);
  const toggleWishlist = useStore(state => state.toggleWishlist);
  const isInWishlist = useStore(state => state.isInWishlist(id as string || '1'));

  // Placeholder product data (since we aren't fetching by ID just yet)
  const currentProduct = {
    id: id as string || '1',
    title: 'Caffe Mocha',
    price: 4.53,
    image: require('../../assets/images/coffee-mocha.png'),
    size: size,
    quantity: 1
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 pt-14 pb-4">
          <TouchableOpacity onPress={() => router.back()} className="p-2">
            <Ionicons name="chevron-back" size={24} color="#313131" />
          </TouchableOpacity>
          <Typography className="text-xl font-sora_600SemiBold">Detail</Typography>
          <TouchableOpacity 
            className="p-2"
            onPress={() => {
              toggleWishlist(currentProduct);
              Toast.show({
                type: 'success',
                text1: isInWishlist ? 'Removed from Wishlist' : 'Added to Wishlist',
                position: 'top',
                topOffset: 60,
              });
            }}
          >
            <Ionicons name={isInWishlist ? "heart" : "heart-outline"} size={24} color={isInWishlist ? "#FF4D4D" : "#313131"} />
          </TouchableOpacity>
        </View>

        <View className="px-6">
          {/* Product Image */}
          <Image 
            source={require('../../assets/images/coffee-mocha.png')} 
            className="w-full h-64 rounded-3xl mb-4" 
            resizeMode="cover" 
          />

          {/* Title & Rating */}
          <Typography className="text-2xl font-sora_600SemiBold text-dark mb-1">Caffe Mocha</Typography>
          <View className="flex-row justify-between items-end border-b border-gray-200 pb-4 mb-4">
            <View>
              <Typography className="text-gray-400 mb-2 mt-1">Ice/Hot</Typography>
              <View className="flex-row items-center">
                <Ionicons name="star" size={20} color="#D7A47A" />
                <Typography className="text-lg font-sora_600SemiBold ml-1">4.8</Typography>
                <Typography className="text-gray-400 ml-1">(230)</Typography>
              </View>
            </View>
            <View className="flex-row">
              <View className="bg-light w-10 h-10 rounded-xl items-center justify-center mr-2">
                <Ionicons name="cafe" size={20} color="#C67C4E" />
              </View>
              <View className="bg-light w-10 h-10 rounded-xl items-center justify-center">
                <Ionicons name="water" size={20} color="#C67C4E" />
              </View>
            </View>
          </View>

          {/* Description */}
          <Typography className="text-lg font-sora_600SemiBold text-dark mb-2">Description</Typography>
          <Typography className="text-gray-500 leading-6 mb-6">
            A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85ml of fresh milk the fo.. <Typography className="text-primary font-sora_600SemiBold">Read More</Typography>
          </Typography>

          {/* Size */}
          <Typography className="text-lg font-sora_600SemiBold text-dark mb-3">Size</Typography>
          <View className="flex-row justify-between mb-8">
            {['S', 'M', 'L'].map((s) => (
              <TouchableOpacity 
                key={s}
                onPress={() => setSize(s)}
                className={`w-[30%] py-2 rounded-xl flex items-center justify-center border ${size === s ? 'border-primary bg-primary/10' : 'border-gray-300 bg-white'}`}
              >
                <Typography className={`${size === s ? 'text-primary font-sora_600SemiBold' : 'text-dark'}`}>{s}</Typography>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View className="absolute bottom-0 w-full bg-white rounded-tl-[30px] rounded-tr-[30px] px-6 py-6 flex-row items-center shadow-lg">
        <View className="flex-1">
          <Typography className="text-gray-400 text-sm mb-1">Price</Typography>
          <Typography className="text-primary text-2xl font-sora_600SemiBold">$ 4.53</Typography>
        </View>
        <Button 
          title="Buy Now" 
          className="flex-1 w-full ml-4" 
          onPress={() => {
            if (!isAuthenticated) {
              router.push('/(auth)/sign-in');
            } else {
              // Add item to cart and go to Orders tab (assuming checkout)
              addToCart(currentProduct);
              Toast.show({
                type: 'success',
                text1: 'Added to Cart',
                text2: `Caffe Mocha (${size}) has been added to your cart!`,
                position: 'top',
                topOffset: 60,
              });
              router.push('/(tabs)/cart');
            }
          }} 
        />
      </View>
    </View>
  );
}
