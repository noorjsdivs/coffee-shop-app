import React, { useState } from 'react';
import { View, TextInput, Alert, KeyboardAvoidingView, Platform, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../components/Button';
import { Typography } from '../../components/Typography';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../store/useStore';
import { auth } from '../../firebaseConfig';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

export default function SignUpScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const setUser = useStore(state => state.setUser);

  const handleSignUp = async () => {
    if (!email || !password || !name) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update firebase profile with name
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, { displayName: name });
      }
      
      // Update global state
      setUser({ ...userCredential.user, displayName: name });
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Sign Up Failed', error.message || 'An error occurred during sign up');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-background"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24 }}>
        <View className="mb-10 items-center mt-10">
          <TouchableOpacity 
            onPress={() => router.push('/(tabs)')}
            className="mb-8 items-center bg-white p-4 rounded-[32px] shadow-sm"
            activeOpacity={0.8}
          >
            <Image 
              source={require('../../assets/images/coffee.png')} 
              className="w-20 h-20 rounded-2xl" 
              resizeMode="cover" 
            />
          </TouchableOpacity>
          <Typography className="text-3xl font-sora_600SemiBold mb-2 text-dark">Create Account</Typography>
          <Typography className="text-gray-500 text-center">Sign up to get started!</Typography>
        </View>

        <View className="mb-4">
          <Typography className="mb-1 text-sm font-sora_600SemiBold">Full Name</Typography>
          <View className="flex-row items-center border border-gray-300 rounded-2xl px-4 py-3 bg-white">
            <Ionicons name="person-outline" size={20} color="#888" className="mr-2" />
            <TextInput 
              className="flex-1 ml-2 font-sora text-dark"
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
            />
          </View>
        </View>

        <View className="mb-4">
          <Typography className="mb-1 text-sm font-sora_600SemiBold">Email Address</Typography>
          <View className="flex-row items-center border border-gray-300 rounded-2xl px-4 py-3 bg-white">
            <Ionicons name="mail-outline" size={20} color="#888" className="mr-2" />
            <TextInput 
              className="flex-1 ml-2 font-sora text-dark"
              placeholder="Email Address"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>
        </View>

        <View className="mb-8">
          <Typography className="mb-1 text-sm font-sora_600SemiBold">Password</Typography>
          <View className="flex-row items-center border border-gray-300 rounded-2xl px-4 py-3 bg-white">
            <Ionicons name="lock-closed-outline" size={20} color="#888" className="mr-2" />
            <TextInput 
              className="flex-1 ml-2 font-sora text-dark"
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>
        </View>

        <Button title="Sign Up" onPress={handleSignUp} isLoading={isLoading} />

        <View className="flex-row justify-center mt-8 pb-10">
          <Typography className="text-gray-500">Already have an account? </Typography>
          <TouchableOpacity onPress={() => router.push('/(auth)/sign-in')}>
            <Typography className="text-primary font-sora_600SemiBold">Login</Typography>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
