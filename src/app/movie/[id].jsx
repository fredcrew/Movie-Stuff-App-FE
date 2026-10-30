import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Platform,
  StyleSheet,
  View,
} from "react-native";
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollViewOffset,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import MiddleSection from "../../components/DetailPage/MiddleSection";
import TopSection from "../../components/DetailPage/TopSection";
import { getFilmBackdrop, getFilmData } from "../../functions/tmdbFetches";
import { globalStyles } from "../../GlobalStyles";

const { width } = Dimensions.get("window");
const newWidth = width > 768 ? globalStyles.desktopWidth + 200 : width;

export default function Detail() {
  const { id, type } = useLocalSearchParams();

  const scrollRef = useAnimatedRef();
  const scrollOffset = useScrollViewOffset(scrollRef);

  const [filmData, setFilmData] = useState({});
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);

  const [filmBanner, setFilmBanner] = useState({
    backdrop: null,
    height: 200,
    banwidth: 500,
  });

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const storedToken = await SecureStore.getItemAsync("token");
        if (storedToken) {
          setToken(storedToken);
        }
      } catch (err) {
        console.error("Failed to fetch token:", err);
      }
    };

    fetchToken();
  }, []);

  useEffect(() => {
    const getData = async () => {
      try {
        // Fetch using the dynamic 'id' and 'type'
        const data = await getFilmData(id, type);
        const { backdrop, height, banwidth } = await getFilmBackdrop(id, type);

        setFilmBanner({ backdrop, height, banwidth });
        setFilmData(data);
      } catch (error) {
        console.error("Failed to fetch film data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id && type) {
      getData();
    }
  }, [id, type]);

  const imageAnimatedStyle = useAnimatedStyle(() => {
    if (!filmBanner.height || !filmBanner.banwidth) return {};
    const translateY = interpolate(
      scrollOffset.value,
      [-filmBanner.height, 0, filmBanner.height],
      [-filmBanner.height / 2, 0, filmBanner.height * 0.75],
    );

    const scale = interpolate(
      scrollOffset.value,
      [-filmBanner.height, 0, filmBanner.height],
      [2, 1, 1],
    );

    return {
      transform: [
        {
          translateY: scrollOffset.value > 0 ? 0 : translateY,
        },
        {
          scale: scrollOffset.value > 0 ? 1 : scale,
        },
      ],
    };
  });

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Animated.ScrollView ref={scrollRef} scrollEventThrottle={16}>
        {loading ? (
          <View style={{ height: 600, justifyContent: "center" }}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        ) : (
          <>
            <View
              style={{
                height: (newWidth / filmBanner.banwidth) * filmBanner.height,
              }}
            >
              <Animated.Image
                source={{
                  uri: filmBanner.backdrop ? filmBanner.backdrop : null,
                }}
                style={[
                  styles.image,
                  imageAnimatedStyle,
                  {
                    aspectRatio:
                      filmBanner.banwidth && filmBanner.height
                        ? filmBanner.banwidth / filmBanner.height
                        : 1,
                  },
                ]}
              />
              <LinearGradient
                colors={["rgba(20, 40, 40, 0)", "rgba(20, 40, 40, 1)"]}
                style={styles.gradient}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
              />
            </View>

            <View style={{ marginTop: Platform.OS === "android" ? 40 : 0 }}>
              <TopSection
                mediaId={id} // Pass the dynamic 'id' down to your components
                mediaType={type}
                mediaData={filmData}
                token={token}
              />
              <MiddleSection mediaId={id} mediaType={type} token={token} />
            </View>
          </>
        )}
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(20, 40, 40)",
  },
  image: {
    width: "100%",
    resizeMode: "contain",
    maxWidth: globalStyles?.desktopWidth || 800,
    marginHorizontal: "auto",
    marginTop: Platform.OS === "android" ? 40 : 0,
  },
  gradient: {
    position: "absolute",
    width: "100%",
    height: "60%",
    bottom: 0,
  },
});
