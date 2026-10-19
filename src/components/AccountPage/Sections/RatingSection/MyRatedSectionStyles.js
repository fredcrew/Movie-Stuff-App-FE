import { Dimensions, StyleSheet } from "react-native";
import { globalStyles } from "../../../../GlobalStyles";
const { width } = Dimensions.get("window");

const newWidth = width > 768 ? globalStyles.desktopWidth - 65 : width;

export const styles = StyleSheet.create({
  whole: {
    flex: 1,
    padding: 10,
    marginBottom: 80
  },
  topSection: {
    width: "100%",
    flexDirection: "column",
    gap: 8,
    marginBottom: 10,
  },
  topRow: {
    flexDirection: "row",
    width: "100%",
    gap: 8,
  },
  bottomRow: {
    flexDirection: "row",
    width: "100%",
    gap: 8,
  },
  filterButton: {
    flex: 1,
    height: 33 * globalStyles.largeScreenUpscale,
    backgroundColor: "#2c3e50",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#445566",
  },
  filterButtonText: {
    color: "#fff",
    fontSize: 13 * globalStyles.largeScreenUpscale,
    fontWeight: "500",
  },
  searchBar: {
    width: "100%",
    height: 33 * globalStyles.largeScreenUpscale,
    backgroundColor: "#2c3e50",
    borderRadius: 6,
    paddingHorizontal: 12,
    color: "#fff",
    fontSize: 14 * globalStyles.largeScreenUpscale,
    borderWidth: 1,
    borderColor: "#445566",
  },
  dropdown: {
    flex: 1,
    height: 33 * globalStyles.largeScreenUpscale,
    backgroundColor: "#2c3e50",
    borderRadius: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#445566",
  },
  dropdownText: {
    color: "#e0e0e0",
    fontSize: 13 * globalStyles.largeScreenUpscale,
  },
  dropdownContainer: {
    backgroundColor: "#1e2a38", // Dark slate background for the whole popup box
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#445566",
    marginTop: 5,
  },
  dropdownItemContainer: {
    backgroundColor: "#1e2a38", // Matches the container so items aren't white
    borderRadius: 8, // Optional: softens the edges of the highlight when tapping
  },
  dropdownItemText: {
    color: "#fff", // Makes the "Action", "Comedy", etc. text white
    fontSize: 14 * globalStyles.largeScreenUpscale,
  },
  dropdownMenu: {
    backgroundColor: "#1e2a38",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#445566",
    marginTop: 5,
    width: 170 * globalStyles.largeScreenUpscale,
    height: 100 * globalStyles.largeScreenUpscale,
  },
  mediaMain: {
    marginTop: 20,
  },
  simpleViewPoster: {
    width: ((newWidth * 0.93) / 3 - 14) * globalStyles.largeScreenUpscale,
    height: ((newWidth * 0.93) / 3 - 14) * (3 / 2) * globalStyles.largeScreenUpscale,
    borderRadius: 2,
    borderColor: "teal",
    borderWidth: 1,
  },
  movie: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    borderBottomColor: "darkslategray",
    borderBottomWidth: 1,
    borderTopColor: "darkslategray",
    borderTopWidth: 1,
  },
  moviePosterDetails: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 0,
  },
  poster: {
    width: 80 * globalStyles.largeScreenUpscale,
    aspectRatio: 2 / 3,
    borderRadius: 2,
    borderColor: "teal",
    borderWidth: 1,
  },
  movieDetails: {
    marginLeft: 10,
    color: "white",
    zIndex: 1,
    width: "100%",
    flexDirection: "column",
  },
  title: {
    fontSize: 16 * globalStyles.largeScreenUpscale,
    color: "white",
  },
  allScores: {
    flexDirection: "row",
    alignItems: "center",
    gap: 35,
    marginTop: 0,
  },
  score: {
    fontSize: 25 * globalStyles.largeScreenUpscale,
    color: "cyan",
    textAlign: "center",
  },
  ratings: {
    color: "cyan",
    fontSize: 14 * globalStyles.largeScreenUpscale,
    margin: 0,
    alignItems: "flex-start",
    flexDirection: "row",
    gap: 20,
  },
  review: {
    color: "white",
    width: "58%",
  },
  descriptions: {
    marginTop: 10,
    marginLeft: 10,
  },
  description: {
    color: "aquamarine",
  },
  advancedTitle: {
    position: "absolute",
    bottom: 5,
    right: 80,
    padding: 5,
    paddingHorizontal: 10,
    backgroundColor: "#1a1a1a",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    zIndex: 4,
  },
  advancedTitleText: {
    color: "darkgrey",
    fontSize: 14 * globalStyles.largeScreenUpscale,
    paddingVertical: 7,
    paddingTop: 14,
  },
  advancedSection: {
    width: "100%",
    height: 180 * globalStyles.largeScreenUpscale,
    flexDirection: "row",
    justifyContent: "space-between",
    borderColor: "darkslategray",
    borderWidth: 1,
    padding: 10,
    flexWrap: "wrap",
  },
  commentsTitle: {
    color: "darkgrey",
    fontSize: 20 * globalStyles.largeScreenUpscale,
  },
  commentsList: {
    maxHeight: 120 * globalStyles.largeScreenUpscale,
  },
  commentItem: {
    color: "cyan",
    fontSize: 18 * globalStyles.largeScreenUpscale,
    marginBottom: 5,
  },
  comment: {
    color: "cyan",
    width: 200 * globalStyles.largeScreenUpscale,
    height: 32 * globalStyles.largeScreenUpscale,
  },
  shareSection: {
    color: "white",
    padding: 0,
    gap: 15,
  },
  shareRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  shareTitle: {
    width: 130 * globalStyles.largeScreenUpscale,
    fontWeight: "400",
    marginBottom: 3,
    color: "darkgrey",
  },
  deleteButton: {
    backgroundColor: "red",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 5,
    marginTop: 20,
  },
  deleteRating: {
    color: "white",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  paginationButton: {
    backgroundColor: "#34495e",
    paddingVertical: 8,
    paddingHorizontal: 38,
    borderRadius: 5,
    color: "white",
    fontSize: 17 * globalStyles.largeScreenUpscale,
    marginTop: 5,
    marginBottom: 20,
  },
  paginationText: {
    color: "cyan",
  },
  backIcon: {
    position: "relative",
    right: 7,
    top: 3,
  },
  forwardIcon: {
    position: "relative",
    left: 7,
    top: 2,
  },
});