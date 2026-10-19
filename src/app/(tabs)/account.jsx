import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AccountPageMain from "../../components/AccountPage/AccountPageMain";
import styles from "../../components/AccountPage/AccountPageMainStyles";
import { ApiProvider } from "../../components/global/context";
import { globalStyles } from "../../GlobalStyles";

export default function Account() {
  const router = useRouter();
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const storedToken = await SecureStore.getItemAsync("token");
        if (storedToken) setToken(storedToken);
      } catch (err) {
        console.error("Error reading token:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchToken();
  }, []);

  // 🚀 The Expo Router way to handle logging in / logging out:
  const handleGoToLogin = async () => {
    await SecureStore.deleteItemAsync("token"); // Clear old tokens
    router.replace("/login"); // Send user to login screen
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: globalStyles?.mainBackground || "black",
        }}
      />
    );
  }

  if (!token) {
    return (
      <View style={styles1.container}>
        <View style={styles.newConversationView}>
          <LinearGradient
            colors={["rgba(255,255,255,0.05)", "rgba(255,255,255,0.02)"]}
            style={styles.gradientBackground}
          >
            <Text style={styles.newConversationText}>
              Log-in or Sign-up to access the account section.
            </Text>
          </LinearGradient>
          <TouchableOpacity
            style={styles.loginPageButton}
            onPress={handleGoToLogin}
          >
            <Text style={styles.loginPageText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles1.container} edges={["top"]}>
      <ApiProvider>
        <AccountPageMain token={token} />
      </ApiProvider>
    </SafeAreaView>
  );
}

const styles1 = StyleSheet.create({
  container: {
    backgroundColor: globalStyles?.mainBackground || "black",
    flex: 1,
  },
});
