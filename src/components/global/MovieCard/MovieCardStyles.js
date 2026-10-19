import { Dimensions, StyleSheet } from "react-native";
import { globalStyles } from "../../../GlobalStyles";

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  movieDisplay: {
    width: width > 768 ? 154 : 140,
    flexDirection: "column",
    alignItems: "center",
    margin: 8,
  },
  posterContainer: {
    width: "100%",
    aspectRatio: 2 / 3,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "teal",
    overflow: "hidden",
    justifyContent: "flex-end",
    backgroundColor: "#1a1a1a",
  },
  posterImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  scoreBar: {
    height: 12,
    width: "100%",
    flexDirection: "row",
    gap: 1.5,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    padding: 2,
  },
  movieTitle: {
    fontSize: width > 768 ? 16 : 14,
    fontWeight: "400",
    color: "beige",
    marginTop: 6,
    fontFamily: globalStyles.fontTwo,
    textAlign: "center",
    width: "100%",
  },
});
