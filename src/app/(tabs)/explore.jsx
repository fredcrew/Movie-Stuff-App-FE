import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Discover from "../../components/discoverPage/discover";
import FilmPickerMain from "../../components/filmPickerPage/filmPicker";
import TriviaMain from "../../components/triviaPage/trivia";
import { globalStyles } from "../../GlobalStyles";

const screenWidth = Dimensions.get("window").width;

const Explore = () => {
  const [section, setSection] = useState("Discover");

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView>
        <LinearGradient
          colors={["#141E30", "#243B55", globalStyles.mainBackground]}
          style={StyleSheet.absoluteFill}
        />

        {/* Swapped standard View for the dark frosted glass BlurView */}
        <BlurView intensity={60} tint="dark" style={styles.nav}>
          <TouchableOpacity
            onPress={() => setSection("Discover")}
            activeOpacity={0.8}
            style={[
              styles.button,
              section === "Discover" && styles.buttonActive,
            ]}
          >
            <Text
              style={[styles.text, section === "Discover" && styles.textActive]}
            >
              Discover
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSection("FilmPicker")}
            activeOpacity={0.8}
            style={[
              styles.button,
              section === "FilmPicker" && styles.buttonActive,
            ]}
          >
            <Text
              style={[
                styles.text,
                section === "FilmPicker" && styles.textActive,
              ]}
            >
              Film Picker
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSection("Trivia")}
            activeOpacity={0.8}
            style={[styles.button, section === "Trivia" && styles.buttonActive]}
          >
            <Text
              style={[styles.text, section === "Trivia" && styles.textActive]}
            >
              Trivia
            </Text>
          </TouchableOpacity>
        </BlurView>

        {section === "Discover" ? (
          <Discover />
        ) : section === "FilmPicker" ? (
          <FilmPickerMain />
        ) : (
          <TriviaMain />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: globalStyles.mainBackground,
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 6, // Tight padding to hug the inner buttons
    paddingVertical: 6,
    borderRadius: 30, // Full rounded pill shape
    marginHorizontal: "auto",
    width: "95%",
    maxWidth: globalStyles.desktopWidth,
    marginTop: Platform.OS === "android" ? 30 : 10,
    marginBottom: 15,
    overflow: "hidden",
    // Glass borders
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  button: {
    flex: 1, // Ensures all three buttons take up exactly equal space
    backgroundColor: "transparent", // Default inactive state
    paddingVertical: 10,
    borderRadius: 25, // Matches the outer pill contour
    alignItems: "center",
    justifyContent: "center",
  },
  buttonActive: {
    backgroundColor: "teal", // Matches your premium app branding
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  text: {
    color: "lightgrey", // Softer color for inactive tabs
    fontSize: screenWidth > 600 ? 17 : 14,
    fontWeight: "600",
  },
  textActive: {
    color: "white", // High contrast for active tab
    fontWeight: "bold",
  },
});

export default Explore;
