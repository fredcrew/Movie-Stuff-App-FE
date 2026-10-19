import { Dimensions, StyleSheet } from "react-native";
const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
    gap: 20,
    marginBottom: 40,
    maxWidth: 600,
    width: "100%",
    alignSelf: "center",
  },
  filmWhole: {
    width: "93%",
    borderRadius: 10,
    backgroundColor: "rgba(71, 61, 64, 0.9)",
    flexDirection: "row",
    alignItems: "center",
    padding: 6,
    height: width > 768 ? 100 : 85,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  poster: {
    borderRadius: 5,
    height: "100%",
    aspectRatio: 2 / 3,
    resizeMode: "cover",
  },
  filmDetails: {
    marginLeft: 15,
    flex: 1,
    height: "100%",
    justifyContent: "center",
    gap: 4,
  },
  title: {
    fontSize: width > 768 ? 24 : 18,
    fontWeight: "400",
    color: "white",
  },
  filmTitle: {
    fontSize: width > 768 ? 22 : 17,
    fontWeight: "300",
    color: "cornsilk",
  },
});

export default styles;
