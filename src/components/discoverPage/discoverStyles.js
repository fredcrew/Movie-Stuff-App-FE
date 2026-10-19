import { StyleSheet, Dimensions } from "react-native";
const screenWidth = Dimensions.get("window").width;
import { globalStyles } from "../../GlobalStyles";

const newWidth =
  screenWidth > 768 ? globalStyles.desktopWidth - 65 : screenWidth;

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    width: globalStyles.contentWidth,
    maxWidth: globalStyles.desktopWidth,
    margin: "auto",
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24 * globalStyles.largeScreenUpscale,
    fontWeight: "bold",
  },
  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: "auto",
    gap: 15,
    marginTop: 20 * globalStyles.largeScreenUpscale,
    width: "89%",
    justifyContent: "center",
    position: "relative",
    zIndex: 300,
  },
  input: {
    flex: 1,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    width: newWidth * 0.42,
    position: "relative",
    zIndex: 300,
    color: "white",
  },
  dropdownContainer: {
    backgroundColor: "lightblue",
    padding: 8,
    borderRadius: 8,
    marginBottom: 16,
    position: "absolute",
    zIndex: 400,
    width: "100%",
    top: 37,
    gap: 7,
  },
  dropdown: {
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: "lightblue",
    width: newWidth * 0.42 * globalStyles.largeScreenUpscale,
    zIndex: 300,
  },
  dropdownText: {
    fontSize: 14,
    backgroundColor: "lightblue",
    zIndex: 300,
  },
  dropdownStyle: {
    width: "40%",
    marginTop: 10,
    zIndex: 300,
  },
  personButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  personPhoto: {
    width: 28 * globalStyles.largeScreenUpscale,
    height: 28 * globalStyles.largeScreenUpscale,
    borderRadius: 14,
    marginRight: 5,
  },
  genreButtonContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    zIndex: 100,
    marginTop: 10,
    position: "relative",
  },
  genreButton: {
    backgroundColor: "lightblue",
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    margin: 4,
    zIndex: 100,
  },
  genreButtonSelected: {
    backgroundColor: globalStyles.buttonColorOne,
  },
  genreText: {
    color: "#333",
    fontSize: screenWidth > 600 ? 18 : 14,
  },
  resultsContainer: {
    gap: 30,
    marginTop: screenWidth > 600 ? 100 : 30,
    paddingHorizontal: (Dimensions.get("window").width - 260) / 2,
    marginBottom: 10,
  },
  filmContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  movieImage: {
    width: 260 * globalStyles.largeScreenUpscale,
    aspectRatio: 2 / 3,
    borderRadius: 4,
    borderColor: "teal",
    borderWidth: 1,
  },
  movieDetails: {
    position: "absolute",
    bottom: 1,
    backgroundColor: "rgba(20, 40, 40, 0.8)",
    width: 258 * globalStyles.largeScreenUpscale,
    borderBottomRightRadius: 4,
    borderBottomLeftRadius: 4,
    borderTopColor: "teal",
    borderWidth: 1,
  },
  movieInfo: {
    textAlign: "center",
    color: "lightgrey",
    fontSize: 17,
  },
  noResults: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16 * globalStyles.largeScreenUpscale,
    color: "#999",
  },
});
