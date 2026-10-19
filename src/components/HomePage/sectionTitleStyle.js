import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");

export const sectionTitleStyles = StyleSheet.create({
  sectionTitle: {
    color: "teal",
    fontSize: width > 768 ? 23 : 19,
    fontWeight: "bold",
    marginBottom: 7,
  },
});
