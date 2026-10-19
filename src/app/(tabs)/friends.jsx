import { LinearGradient } from "expo-linear-gradient";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

// ⚠️ IMPORTANT: Double-check these relative paths from src/app/(tabs)/
import FriendsMain from "../../components/friendsPage/friendsMain";
import { globalStyles } from "../../GlobalStyles";

export default function Friends() {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const storedToken = await SecureStore.getItemAsync("token");
        if (storedToken) {
          setToken(storedToken);
        }
      } catch (err) {
        console.error("Failed to read token from SecureStore:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchToken();
  }, []);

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

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: globalStyles?.mainBackground || "black",
      }}
    >
      <LinearGradient
        colors={["#141E30", "#243B55", globalStyles?.mainBackground || "black"]}
        style={StyleSheet.absoluteFill}
      />
      <FriendsMain token={token} />
    </View>
  );
}
