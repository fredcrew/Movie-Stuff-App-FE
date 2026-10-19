import FontAwesome from "@expo/vector-icons/FontAwesome"; // Using Expo's built-in version!
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollViewOffset,
} from "react-native-reanimated";

import MainHome from "../../components/HomePage/MainHome";
import WeeklyPoll from "../../components/HomePage/Poll";
import TopOfWeek from "../../components/HomePage/TopOfWeek";
import { fetchBackgroundImage } from "../../functions/tmdbFetches";

export default function Home() {
  const { width } = useWindowDimensions();
  const IMG_HEIGHT = width > 768 ? 650 : 500;

  const scrollRef = useAnimatedRef();
  const scrollOffset = useScrollViewOffset(scrollRef);
  const [imagePath, setImagePath] = useState("");

  useEffect(() => {
    const getData = async () => {
      try {
        const { movieImagePath } = await fetchBackgroundImage();
        setImagePath(movieImagePath);
      } catch (error) {
        console.error("Failed to fetch background:", error);
      }
    };
    getData();
  }, []);

  const imageAnimatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollOffset.value,
      [-IMG_HEIGHT, 0, IMG_HEIGHT],
      [-IMG_HEIGHT / 2, 0, IMG_HEIGHT * 0.75],
    );

    const scale = interpolate(
      scrollOffset.value,
      [-IMG_HEIGHT, 0, IMG_HEIGHT],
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

  const handleScroll = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ y: 600, animated: true });
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1, // Added flex: 1 to ensure it fills the screen properly
      backgroundColor: "black",
      alignItems: "center",
      justifyContent: "center",
    },
    image: {
      width: "100%",
      height: IMG_HEIGHT,
    },
    gradient: {
      position: "absolute",
      width: "100%",
      height: "60%",
      bottom: 0,
    },
    headerText: {
      alignItems: "center",
      justifyContent: "center",
      marginTop: 20,
      width: "100%",
      alignSelf: "center",
    },
    welcomeText: {
      fontSize: width > 768 ? 38 : 24,
      fontWeight: "800",
      color: "rgb(250, 249, 246)",
      textAlign: "center",
      letterSpacing: 1.5,
      marginBottom: 12,
    },
    actionText: {
      flexDirection: "row",
      justifyContent: "center", // Centers them tightly rather than throwing them to the edges
      alignItems: "center",
      gap: 12, // Native flex gap is perfect for this
      marginBottom: 10,
    },
    actionItem: {
      fontSize: width > 768 ? 20 : 14,
      color: "lightgrey", // Softer color for secondary text
      fontWeight: "500",
      textTransform: "uppercase",
      letterSpacing: 1,
    },
    dot: {
      fontSize: width > 768 ? 18 : 12,
      color: "teal", // Subtle accent color for the separators
    },
    chevronButton: {
      padding: 15, // Expands the touchable area making it much easier to hit on mobile
      marginTop: 5,
    },
  });

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        style={{ width: "100%" }}
        ref={scrollRef}
        scrollEventThrottle={16}
      >
        <View style={{ height: IMG_HEIGHT }}>
          <Animated.Image
            source={{
              uri: imagePath ? imagePath : null,
            }}
            style={[styles.image, imageAnimatedStyle]}
            resizeMode="cover"
          />
          <LinearGradient
            colors={["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 1)"]}
            style={styles.gradient}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
          />
        </View>

        <View style={styles.headerText}>
          {/* Back to a single, unified string */}
          <Text style={styles.welcomeText}>WELCOME TO MOVIE STUFF</Text>

          <View style={styles.actionText}>
            <Text style={styles.actionItem}>Rate</Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.actionItem}>Discover</Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.actionItem}>Share</Text>
          </View>

          <TouchableOpacity
            onPress={handleScroll}
            activeOpacity={0.6}
            style={styles.chevronButton}
          >
            <FontAwesome
              name="chevron-down"
              size={width > 768 ? 45 : 35}
              color="teal"
            />
          </TouchableOpacity>
        </View>

        <TopOfWeek />

        <WeeklyPoll />

        <MainHome />
      </Animated.ScrollView>
    </View>
  );
}
