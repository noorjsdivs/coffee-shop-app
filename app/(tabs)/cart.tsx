import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../../components/Typography';
import { Button } from '../../components/Button';
import { useStore } from '../../store/useStore';

export default function CartScreen() {
  const router = useRouter();
  const cart = useStore(state => state.cart);
  const removeFromCart = useStore(state => state.removeFromCart);
  const updateQuantity = useStore(state => state.updateQuantity);
  const getCartTotal = useStore(state => state.getCartTotal);

  return (
    <View className="flex-1 bg-background">
      <View className="pt-14 pb-4 px-6 flex-row items-center justify-between bg-white shadow-sm">
        <Typography className="text-xl font-sora_600SemiBold mt-4">Cart</Typography>
      </View>

      {cart.length === 0 ? (
        <View className="flex-1 items-center justify-center -mt-20">
          <Ionicons name="cart-outline" size={80} color="#E3E3E3" />
          <Typography className="text-gray-400 mt-4 font-sora_600SemiBold">Your cart is empty</Typography>
        </View>
      ) : (
        <ScrollView className="flex-1 pt-4 px-6" contentContainerStyle={{ paddingBottom: 160 }} showsVerticalScrollIndicator={false}>
          {cart.map((item, index) => (
            <View key={`${item.id}-${item.size}-${index}`} className="flex-row items-center bg-white p-3 rounded-3xl mb-4 shadow-sm">
              <Image source={item.image} className="w-20 h-20 rounded-2xl" resizeMode="cover" />
              <View className="flex-1 ml-4 py-1 justify-between flex-row">
                <View className="flex-1">
                  <Typography className="font-sora_600SemiBold text-dark text-base mb-1">{item.title}</Typography>
                  <Typography className="text-gray-400 text-xs mb-2">{item.subtitle || 'Coffee'} • {item.size}</Typography>
                  <Typography className="text-dark font-sora_600SemiBold text-lg">${(item.price * item.quantity).toFixed(2)}</Typography>
                </View>
                
                {/* Quantity Controls & Delete */}
                <View className="items-end justify-between ml-2">
                  <TouchableOpacity 
                    onPress={() => removeFromCart(item.id, item.size)} 
                    className="p-1 mb-2 bg-red-50 rounded-full w-8 h-8 items-center justify-center"
                  >
                    <Ionicons name="trash-outline" size={16} color="#FF4D4D" />
                  </TouchableOpacity>
                  
                  <View className="flex-row items-center bg-[#F9F2ED] rounded-full px-2 py-1">
                    <TouchableOpacity 
                      onPress={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                      className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm"
                    >
                      <Ionicons name="remove" size={14} color="#313131" />
                    </TouchableOpacity>
                    
                    <Typography className="mx-3 font-sora_600SemiBold text-sm">{item.quantity}</Typography>
                    
                    <TouchableOpacity 
                      onPress={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                      className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-sm"
                    >
                      <Ionicons name="add" size={14} color="white" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      )}

      {cart.length > 0 && (
        <View className="absolute bottom-20 w-full bg-white rounded-tl-[40px] rounded-tr-[40px] px-6 pt-6 pb-28 flex-row items-center shadow-lg border border-gray-100">
          <View className="flex-1">
            <Typography className="text-gray-400 text-sm mb-1 text-center sm:text-left">Total Price</Typography>
            <Typography className="text-primary text-2xl font-sora_600SemiBold">${getCartTotal().toFixed(2)}</Typography>
          </View>
          <Button 
            title="Checkout" 
            className="flex-1 w-full ml-4" 
            onPress={() => {
              // Proceed to checkout flow
            }} 
          />
        </View>
      )}
    </View>
  );
}
