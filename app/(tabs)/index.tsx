import React, { useState } from 'react';
import { View, ScrollView, TextInput, Image, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../../components/Typography';
import { ProductCard } from '../../components/ProductCard';
import { useStore } from '../../store/useStore';
import Toast from 'react-native-toast-message';

const CATEGORIES = ['All Coffee', 'Machiato', 'Latte', 'Americano'];

const PRODUCTS = [
  { id: '1', title: 'Caffe Mocha', subtitle: 'Deep Foam', price: 4.53, rating: 4.8, image: require('../../assets/images/coffee-mocha.png') },
  { id: '2', title: 'Flat White', subtitle: 'Espresso', price: 3.53, rating: 4.8, image: require('../../assets/images/flat-coffee.png') },
  { id: '3', title: 'Latte', subtitle: 'Hot', price: 5.53, rating: 4.9, image: require('../../assets/images/coffee-lattee.png') },
  { id: '4', title: 'Black Coffee', subtitle: 'Ice', price: 6.53, rating: 4.7, image: require('../../assets/images/coffee.png') },
];

export default function HomeScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All Coffee');
  const user = useStore(state => state.user);
  const addToCart = useStore(state => state.addToCart);

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header Section */}
        <View className="bg-dark px-6 pt-16 pb-24 rounded-bl-[40px] rounded-br-[40px]">
          <View className="flex-row justify-between items-center mb-6">
            <View>
              <Typography className="text-gray-400 text-xs mb-1">
                {user ? `Hello, ${user.displayName || user.email?.split('@')[0]}` : 'Location'}
              </Typography>
              <View className="flex-row items-center">
                <Typography className="text-white font-sora_600SemiBold mr-1">New York, USA</Typography>
                <Ionicons name="chevron-down" size={16} color="white" />
              </View>
            </View>
            <View className="w-12 h-12 rounded-2xl overflow-hidden">
              <Image source={require('../../assets/images/avatar.png')} className="w-full h-full" />
            </View>
          </View>

          {/* Search Bar */}
          <View className="flex-row items-center">
            <View className="flex-1 flex-row items-center bg-[#414141] rounded-2xl px-4 py-3 mr-3">
              <Ionicons name="search" size={20} color="white" className="mr-2" />
              <TextInput 
                placeholder="Search coffee" 
                placeholderTextColor="#A9A9A9" 
                className="flex-1 font-sora text-white" 
              />
            </View>
            <TouchableOpacity className="bg-primary w-12 h-12 rounded-2xl flex items-center justify-center">
              <Ionicons name="options" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Promo Banner */}
        <View className="px-6 -mt-16 mb-6">
          <View className="w-full h-36 rounded-3xl overflow-hidden relative">
            <Image source={require('../../assets/images/coffee-banner.png')} className="w-full h-full" resizeMode="cover" />
            <View className="absolute top-4 left-4">
              <View className="bg-red-500 rounded-lg px-2 py-1 self-start mb-2">
                <Typography className="text-white text-xs font-sora_600SemiBold">Promo</Typography>
              </View>
              <View className="bg-black/60 px-2 py-1 rounded">
                <Typography className="text-white text-2xl font-sora_600SemiBold">Buy one get</Typography>
                <Typography className="text-white text-2xl font-sora_600SemiBold">one FREE</Typography>
              </View>
            </View>
          </View>
        </View>

        {/* Categories */}
        <View className="pl-6 mb-6">
          <FlatList 
            data={CATEGORIES}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity 
                activeOpacity={0.8}
                onPress={() => setActiveCategory(item)}
                className={`mr-4 px-4 py-2 rounded-xl ${activeCategory === item ? 'bg-primary' : 'bg-white'}`}
              >
                <Typography className={`${activeCategory === item ? 'text-white' : 'text-dark'} font-sora_600SemiBold`}>
                  {item}
                </Typography>
              </TouchableOpacity>
            )}
            keyExtractor={(item) => item}
          />
        </View>

        {/* Product Grid */}
        <View className="px-6 flex-row flex-wrap justify-between">
          {PRODUCTS.map((item) => (
            <ProductCard 
              key={item.id}
              title={item.title}
              subtitle={item.subtitle}
              price={item.price}
              rating={item.rating}
              imageUrl={item.image}
              onPress={() => router.push(`/product/${item.id}`)}
              onAdd={() => {
                addToCart({
                  id: item.id,
                  title: item.title,
                  price: item.price,
                  image: item.image,
                  size: 'M',
                  quantity: 1
                });
                Toast.show({
                  type: 'success',
                  text1: 'Added to Cart',
                  text2: `${item.title} has been added to your cart!`,
                  position: 'bottom',
                  bottomOffset: 120,
                });
              }}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
