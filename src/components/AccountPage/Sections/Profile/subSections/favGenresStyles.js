import { Dimensions, StyleSheet } from "react-native";
const { width } = Dimensions.get("window");

export const genrestyles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  blurView: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  chartContainer: {
    width: "90%",
    justifyContent: "center",
    backgroundColor: 'rgba(34, 36, 41, 0.9)',
    borderColor: 'grey',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    alignSelf: 'center',
    paddingTop: 20,         // Keeps the top neat
    paddingBottom: 60,      // <--- THIS stretches the bottom down to catch the tilted labels!
    paddingHorizontal: 10,
  },
});
