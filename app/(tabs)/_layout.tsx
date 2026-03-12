import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Text } from 'react-native';
import { useStore } from '../../store/useStore';

export default function TabLayout() {
  const cartItemCount = useStore(state => state.cart.reduce((total, item) => total + item.quantity, 0));
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#F9F2ED',
          borderTopWidth: 0,
          elevation: 0,
          height: 80,
          borderTopRightRadius: 30,
          borderTopLeftRadius: 30,
          position: 'absolute',
        },
        tabBarActiveTintColor: '#C67C4E',
        tabBarInactiveTintColor: '#A9A9A9',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <View className={focused ? "items-center" : ""}>
              <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={color} />
              {focused && <View className="h-1 w-4 bg-primary rounded-full mt-1" />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="wishlist"
        options={{
          title: 'Wishlist',
          tabBarIcon: ({ color, focused }) => (
            <View className={focused ? "items-center" : ""}>
              <Ionicons name={focused ? 'heart' : 'heart-outline'} size={24} color={color} />
              {focused && <View className="h-1 w-4 bg-primary rounded-full mt-1" />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ color, focused }) => (
            <View className={focused ? "items-center" : "relative"}>
              <Ionicons name={focused ? 'cart' : 'cart-outline'} size={24} color={color} />
              {cartItemCount > 0 && (
                <View className="absolute -top-2 -right-2 bg-primary rounded-full w-4 h-4 items-center justify-center">
                  <Text className="text-white text-[10px] font-bold">{cartItemCount}</Text>
                </View>
              )}
              {focused && <View className="h-1 w-4 bg-primary rounded-full mt-1" />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Notifications',
          tabBarIcon: ({ color, focused }) => (
            <View className={focused ? "items-center" : ""}>
              <Ionicons name={focused ? 'notifications' : 'notifications-outline'} size={24} color={color} />
              {focused && <View className="h-1 w-4 bg-primary rounded-full mt-1" />}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ color, focused }) => (
            <View className={focused ? "items-center" : ""}>
              <Ionicons name={focused ? 'bag' : 'bag-outline'} size={24} color={color} />
              {focused && <View className="h-1 w-4 bg-primary rounded-full mt-1" />}
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
