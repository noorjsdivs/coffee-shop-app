import React from 'react';
import { View, Image, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../components/Button';
import { Typography } from '../components/Typography';
import Animated, { FadeInDown, FadeInUp, useSharedValue, useAnimatedStyle, withTiming, Easing, withRepeat } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

export default function SplashScreen() {
  const router = useRouter();

  // Slow zoom-in animation for background
  const scale = useSharedValue(1);
  React.useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.1, { duration: 10000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const animatedBackgroundStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" />
      {/* Background Image */}
      <View className="absolute w-full h-full bottom-0 overflow-hidden">
        <Animated.Image 
          source={require('../assets/images/home-screen-banner.png')} 
          className="w-full h-full" 
          resizeMode="cover" 
          style={animatedBackgroundStyle}
        />
        <LinearGradient
          colors={['transparent', '#050505']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 0.3 }}
          className="absolute bottom-0 w-full h-full"
        />
      </View>
      
      {/* Content */}
      <View className="flex-1 justify-end px-6 pb-12">
        <Animated.View entering={FadeInUp.delay(300).duration(800)}>
          <Typography className="text-white text-[32px] text-center font-sora_600SemiBold mb-2 leading-tight">
            Fall in Love with Coffee in Blissful Delight!
          </Typography>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(500).duration(800)}>
          <Typography className="text-[#A2A2A2] text-center text-[14px] mb-8 leading-relaxed">
            Welcome to our cozy coffee corner, where every cup is a delightful for you.
          </Typography>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(700).duration(800)}>
          {/* USER INSTRUCTION: Navigate straight to Tabs on Get Started */}
          <Button 
            title="Get Started" 
            className="w-full rounded-[16px] bg-[#C67C4E] h-[56px]"
            textStyle={{ fontSize: 16, fontFamily: 'Sora_600SemiBold' }}
            onPress={() => router.push('/(tabs)')} 
          />
        </Animated.View>
      </View>
    </View>
  );
}
