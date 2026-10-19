import { Dimensions, StyleSheet } from "react-native";
const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
  movieMain: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12, // Native flex gap instead of complex math
    paddingBottom: 20,
  },
  singularMovieMain: {
    height: width > 768 ? 80 : 75, // Slightly taller to give the text room to breathe
    width: "48%", // Automatically handles 2 columns perfectly
    borderRadius: 8,
    overflow: "hidden", // Ensures the image and overlay respect the rounded corners
    backgroundColor: "#1a1a1a",
    // Subtle shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  imageBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  overlay: {
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.55)", // This applies the dark tint over the image
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  movieTitle: {
    color: "white",
    fontWeight: "700",
    fontSize: width > 768 ? 16 : 14,
    flex: 1, // Pushes the score to the right without overlapping
    marginRight: 8,
  },
  movieScore: {
    color: "teal",
    fontWeight: "bold",
    fontSize: width > 768 ? 17 : 15,
  },
});
