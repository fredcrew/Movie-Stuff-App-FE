import { StyleSheet, Dimensions } from "react-native";
import { globalStyles } from "../../GlobalStyles";
const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    width: globalStyles.contentWidth,
    maxWidth: globalStyles.desktopWidth,
    margin: "auto",
  },
  movieVideo: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: 5,
    padding: 0,
    marginHorizontal: "auto",
    marginVertical: 20,
  },
  section: {
    marginTop: 40,
    width: "100%",
  },
  headers: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerText: {
    fontSize: width > 768 ? globalStyles.largerTitleHeader : 18,
    color: "darkgrey",
    fontWeight: "500",
    marginBottom: 7,
  },
  buttonText: {
    color: globalStyles.buttonColorOne,
    textDecorationLine: "underline",
    fontSize: width > 768 ? 14 : 12,
  },
  imagesSection: {
    marginTop: 40,
  },
  imagesParent: {
    flexDirection: "row",
    height: width > 768 ? 145 : 100,
  },
  movieImage: {
    width: width > 768 ? 220 : 180,
    aspectRatio: 3 / 2,
    objectFit: "cover",
    borderRadius: 5,
    marginRight: 10,
  },
  videosSection: {
    marginTop: 40,
  },
  videosParent: {
    flexDirection: "row",
    gap: 10,
    height: width > 768 ? 220 : 175,
    marginBottom: 50,
  },
  ytVideo: {
    borderRadius: 5,
    width: width > 768 ? 400 : 300,
    aspectRatio: 16 / 9,
    marginRight: 10,
  },
  similarSection: {
    marginTop: 20,
  },
  similarFilmsParent: {
    flexDirection: "row",
    gap: 10,
    overflow: "scroll",
    height: "auto",
  },
  similarFilm: {
    borderColor: "teal",
    borderWidth: 1,
    width: width > 768 ? 150 : 117,
    borderStyle: "solid",
    aspectRatio: 2 / 3,
  },
  similarFilmPoster: {
    width: width > 768 ? 148 : 115,
    aspectRatio: 2 / 3,
  },
});
