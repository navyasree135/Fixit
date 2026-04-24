import { useColorScheme } from '@/hooks/useColorScheme';
import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring, 
  withDelay, 
  withSequence,
  Easing,
  runOnJS
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { CartProvider } from '../context/CartContext';
import { UserProvider } from '../context/UserContext';
import { ThemeProvider as AppThemeProvider } from '../context/ThemeContext';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { AnalyticsProvider } from '../context/AnalyticsContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

// Service icons data
const serviceIcons = [
  { id: 'healthcare', icon: 'medical', color: '#059669', title: 'Healthcare' },
  { id: 'home', icon: 'home', color: '#7C3AED', title: 'Home' },
  { id: 'automobile', icon: 'car', color: '#1E3A8A', title: 'Automobile' },
  { id: 'appliance', icon: 'construct', color: '#DC2626', title: 'Appliance' },
  { id: 'realestate', icon: 'business', color: '#059669', title: 'Real Estate' },
];

function AnimatedSplashScreen() {
  // Animation values for Zomato-style splash
  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.5);
  const logoTranslateY = useSharedValue(20);
  
  const taglineOpacity = useSharedValue(0);
  const taglineTranslateY = useSharedValue(15);
  
  const backgroundOpacity = useSharedValue(0);

  useEffect(() => {
    // Start the animation sequence
    const startAnimation = () => {
      // 1. Show background
      backgroundOpacity.value = withTiming(1, { duration: 300 });
      
      // 2. Show logo with bounce effect
      setTimeout(() => {
        logoOpacity.value = withTiming(1, { duration: 600 });
        logoScale.value = withSequence(
          withTiming(1.1, { duration: 300, easing: Easing.out(Easing.back(1.5)) }),
          withTiming(1, { duration: 200, easing: Easing.out(Easing.back(1.2)) })
        );
        logoTranslateY.value = withTiming(0, { duration: 600, easing: Easing.out(Easing.cubic) });
      }, 200);
      
      // 3. Show tagline
      setTimeout(() => {
        taglineOpacity.value = withTiming(1, { duration: 500 });
        taglineTranslateY.value = withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) });
      }, 800);
    };

    startAnimation();
  }, []);

  // Animated styles
  const backgroundStyle = useAnimatedStyle(() => ({
    opacity: backgroundOpacity.value,
  }), []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [
      { scale: logoScale.value },
      { translateY: logoTranslateY.value },
    ],
  }), []);

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineTranslateY.value }],
  }), []);

  return (
    <View style={styles.splashContainer}>
      {/* Blue Gradient Background */}
      <Animated.View style={[StyleSheet.absoluteFillObject, backgroundStyle]}>
        <LinearGradient
          colors={['#004c8f', '#0c1a5d']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
      </Animated.View>
      
      {/* Fixit Logo */}
      <Animated.View style={[styles.logoContainer, logoStyle]}>
        <Text style={styles.logoText}>FIXIT</Text>
      </Animated.View>
      
      {/* Tagline */}
      <Animated.View style={[styles.taglineContainer, taglineStyle]}>
        <Text style={styles.taglineText}>service at your door step</Text>
      </Animated.View>
    </View>
  );
}

// Prevent the native splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

function RootLayoutContent() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  const [showSplash, setShowSplash] = useState(true);
  const [hasNavigated, setHasNavigated] = useState(false);
  const router = useRouter();
  const { session, loading: authLoading } = useAuth();

  // Hide native splash screen when fonts are loaded and app is ready
  useEffect(() => {
    if (loaded) {
      // Hide native splash immediately so only custom splash shows
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4000); // 4 seconds
    return () => clearTimeout(timer);
  }, []);

  // Reset navigation state when app starts
  useEffect(() => {
    const resetAppState = async () => {
      setHasNavigated(false);
      
      // Uncomment the line below to clear all auth data for testing
      // await AsyncStorage.removeItem('auth_logged_in');
      // await AsyncStorage.removeItem('user_profile');
      // await AsyncStorage.removeItem('user_avatar_uri');
    };
    resetAppState();
  }, []);

  // Navigate based on authentication status after splash screen
  useEffect(() => {
    const navigateAfterSplash = () => {
      if (!showSplash && !authLoading && !hasNavigated) {
        if (session) {
          // User is logged in, go to location fetching first
          setHasNavigated(true);
          router.replace('/location/fetching');
        } else {
          // User is not logged in, show onboarding
          setHasNavigated(true);
          router.replace('/onboarding');
        }
      }
    };

    navigateAfterSplash();
  }, [showSplash, authLoading, hasNavigated, session]);

  if (!loaded) {
    return null;
  }

  // Show splash screen while loading
  if (showSplash) {
    return <AnimatedSplashScreen />;
  }
  return (
    <NavigationThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnalyticsProvider>
        <UserProvider>
          <CartProvider>
            <Stack>
              <Stack.Screen name="onboarding" options={{ headerShown: false }} />
              <Stack.Screen name="subcategories/login" options={{ headerShown: false }} />
              <Stack.Screen name="subcategories/otp" options={{ headerShown: false }} />
              <Stack.Screen name="location/fetching" options={{ headerShown: false }} />
              <Stack.Screen name="location/select" options={{ headerShown: false }} />
              <Stack.Screen name="location/new" options={{ headerShown: false }} />
              <Stack.Screen name="location/confirm" options={{ headerShown: false }} />
              <Stack.Screen name="booking/confirmed" options={{ headerShown: false }} />
              <Stack.Screen name="profile/auth-profile" options={{ headerShown: false }} />
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="+not-found" />
            </Stack>
            <StatusBar style="auto" />
          </CartProvider>
        </UserProvider>
      </AnalyticsProvider>
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AppThemeProvider>
      <AuthProvider>
        <RootLayoutContent />
      </AuthProvider>
    </AppThemeProvider>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 72,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 4,
    textTransform: 'uppercase',
    fontFamily: 'Arial-Bold',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  taglineContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  taglineText: {
    fontSize: 14,
    fontWeight: '300',
    color: '#FFFFFF',
    letterSpacing: 3,
    textTransform: 'uppercase',
    fontFamily: 'Arial',
  },
});