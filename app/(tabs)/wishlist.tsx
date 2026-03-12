import { View, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../../components/Typography';
import { ProductCard } from '../../components/ProductCard';
import { useStore } from '../../store/useStore';
import Toast from 'react-native-toast-message';

export default function WishlistScreen() {
  const router = useRouter();
  const wishlist = useStore(state => state.wishlist);
  const addToCart = useStore(state => state.addToCart);

  return (
    <View className="flex-1 bg-background">
      <View className="pt-14 pb-4 px-6 flex-row items-center justify-between bg-white shadow-sm">
        <Typography className="text-xl font-sora_600SemiBold mt-4">Wishlist</Typography>
      </View>

      {wishlist.length === 0 ? (
        <View className="flex-1 items-center justify-center -mt-20">
          <Ionicons name="heart-outline" size={80} color="#E3E3E3" />
          <Typography className="text-gray-400 mt-4 font-sora_600SemiBold">Your wishlist is empty</Typography>
        </View>
      ) : (
        <ScrollView className="flex-1 pt-6 px-6" contentContainerStyle={{ paddingBottom: 120 }}>
          <View className="flex-row flex-wrap justify-between">
            {wishlist.map((item, index) => (
              <ProductCard 
                key={`${item.id}-${index}`}
                title={item.title}
                subtitle="From Wishlist"
                price={item.price}
                rating={4.8} // Using static rating since we didn't save it to the store model
                imageUrl={item.image}
                onPress={() => router.push(`/product/${item.id}`)}
                onAdd={() => {
                  addToCart({
                    ...item,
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
      )}
    </View>
  );
}
