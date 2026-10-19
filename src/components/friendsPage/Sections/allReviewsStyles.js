import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");

// Calculate EXACT pixels so the Swiper's stack math centers perfectly
const CARD_WIDTH = width > 768 ? 400 : width * 0.85;
const CARD_HEIGHT = CARD_WIDTH * 1.5; // 2/3 aspect ratio

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
    alignItems: "center",
  },
  cardContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    alignSelf: "center",
    marginTop: 30,
    marginRight: "9%",

    borderRadius: 16,
    justifyContent: "flex-end",
    backgroundColor: "#1a1a1a",
    overflow: "hidden",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 6,
  },
  poster: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  gradient: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "55%",
  },
  details: {
    width: "100%",
    padding: 20,
    paddingBottom: 25,
    zIndex: 2,
  },
  title: {
    color: "white",
    fontSize: width > 768 ? 32 : 26,
    fontWeight: "bold",
    marginBottom: 12,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 10,
  },
  reviewHeader: {
    color: "teal",
    fontWeight: "600",
    fontSize: width > 768 ? 18 : 16,
    marginLeft: 8,
    flexShrink: 1,
  },
  reviewDate: {
    color: "lightgrey",
    fontSize: width > 768 ? 16 : 14,
    fontWeight: "500",
  },
  scoreContainer: {
    marginBottom: 10,
  },
  reviewText: {
    color: "white",
    fontSize: width > 768 ? 18 : 15,
    lineHeight: 22,
    opacity: 0.9,
  },
});
