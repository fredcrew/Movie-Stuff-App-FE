import { AnimatedSplashOverlay } from "@/components/animated-icon";
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
  useRouter,
  useSegments,
} from "expo-router";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View, useColorScheme } from "react-native";
import { ApiProvider } from "../components/global/context";
import checkLoginStatus from "../functions/checkLoginStatus";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  // State to track if we know who the user is yet
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const segments = useSegments();
  const router = useRouter();

  // 1. Check if the user is logged in behind the scenes
  useEffect(() => {
    const fetchLoginStatus = async () => {
      try {
        const status = await checkLoginStatus();
        setIsLoggedIn(status);
      } catch (error) {
        console.error("Auth check failed:", error);
      } finally {
        setAuthChecked(true); // We are done checking!
      }
    };
    fetchLoginStatus();
  }, []);

  useEffect(() => {
    if (!authChecked) return;

    if (isLoggedIn && segments[0] === "login") {
      router.replace("/(tabs)");
    } else if (!isLoggedIn && segments[0] !== "login") {
      router.replace("/login");
    }
  }, [isLoggedIn, authChecked, segments]);

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />

      {!authChecked ? (
        <View
          style={{
            flex: 1,
            backgroundColor: colorScheme === "dark" ? "#000" : "#fff",
          }}
        />
      ) : (
        <ApiProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="login" />

          {/* We can even drop your dynamic movie screen in right now for later! */}
          <Stack.Screen
            name="movie/[id]"
            options={{
              headerShown: true,
              headerTitle: "",
              headerTransparent: true,
              headerLeft: () => (
                <TouchableOpacity
                  onPress={() => router.back()} // 🚀 Added the back command!
                  style={{ padding: 0, paddingLeft: 0 }}
                >
                  <Text style={{ color: "white", fontSize: 25 }}>{"<"}</Text>
                </TouchableOpacity>
              ),
            }}
          />

          <Stack.Screen name="stats" options={{ headerShown: false }} />
          <Stack.Screen
            name="more"
            options={{
              headerShown: true,
              headerTitle: "",
              headerTransparent: true,
              headerLeft: () => (
                <TouchableOpacity
                  onPress={() => router.back()} 
                  style={{ padding: 10, paddingLeft: 0 }}
                >
                  <Text style={{ color: "white", fontSize: 25 }}>{"<"}</Text>
                </TouchableOpacity>
              ),
            }}
          />
          {/* Inside your Stack in _layout.jsx */}
          <Stack.Screen 
            name="settings" 
            options={{             
            headerShown: false,
            contentStyle: { backgroundColor: "#121212" } // Prevents the white flash!
          }} 
          />
        </Stack>
        </ApiProvider>
      )}
    </ThemeProvider>
  );
}


