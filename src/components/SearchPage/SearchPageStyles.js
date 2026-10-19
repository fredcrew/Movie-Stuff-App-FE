import { StyleSheet, Platform } from "react-native";
import { globalStyles } from "../../GlobalStyles";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    maxWidth: globalStyles.desktopWidth,
    margin: "auto",
    width: globalStyles.contentWidth,
    marginTop: Platform.OS === "android" ? 45 : 0,
  },
  searchBar: {
    width: "100%",
    backgroundColor: "darkslategrey",
    marginHorizontal: "auto",
    height: 36 * globalStyles.largeScreenUpscale,
    padding: 5,
    borderRadius: 5,
    fontSize: 14 * globalStyles.largeScreenUpscale,
    color: "white",
  },

  resultsName: {
    fontSize: 20 * globalStyles.largeScreenUpscale,
    color: "cyan",
  },
  buttonsMain: {
    flexDirection: "row",
    justifyContent: "space-around",
    flex: 1,
    marginVertical: 20,
    backgroundColor: "rgba(70, 70, 70, 0.7)",
    height: 40 * globalStyles.largeScreenUpscale,
    borderRadius: 10,
    alignItems: "center",
  },
  button: {
    backgroundColor: "darkslategray",
    borderRadius: 3,
    width: 100 * globalStyles.largeScreenUpscale,
    borderRadius: 5,
    height: 26 * globalStyles.largeScreenUpscale,
    justifyContent: "center",
  },
  buttonText: {
    color: "cyan",
    fontWeight: "700",
    textAlign: "center",
  },
  mediaContainer: {
    marginBottom: 20,
  },
  media: {
    flexDirection: "row",
    alignItems: "center",
  },
  poster: {
    height: 110 * globalStyles.largeScreenUpscale,
    width: 70 * globalStyles.largeScreenUpscale,
    borderRadius: 3,
    borderColor: "teal",
    borderWidth: 1,
  },
  movieInfo: {
    marginLeft: 10,
    flex: 1,
    minHeight: 110 * globalStyles.largeScreenUpscale,
    maxWidth: "55%",
  },
  title: {
    fontSize: 16 * globalStyles.largeScreenUpscale,
    fontWeight: "bold",
    color: "aquamarine",
  },
  release: {
    color: "cyan",
    fontSize: 13 * globalStyles.largeScreenUpscale,
    marginBottom: 7,
  },
  overview: {
    color: "cyan",
    fontSize: 11 * globalStyles.largeScreenUpscale,
    height: 50 * globalStyles.largeScreenUpscale,
  },
  rating: {
    fontSize: 18 * globalStyles.largeScreenUpscale,
    marginLeft: 30,
    color: "white",
  },
  personInfo: {
    marginLeft: 10,
    flex: 1,
  },
  personKnownFor: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
    maxWidth: 85 * globalStyles.largeScreenUpscale,
  },
  personMovie: {
    alignItems: "center",
    marginRight: 10,
  },
  personPoster: {
    height: 110 * globalStyles.largeScreenUpscale,
    width: 80 * globalStyles.largeScreenUpscale,
    borderColor: "teal",
    borderWidth: 1,
    borderRadius: 2,
  },
  personKnownForTitle: {
    fontSize: 12 * globalStyles.largeScreenUpscale,
    color: "white",
    maxWidth: 80 * globalStyles.largeScreenUpscale,
  },
});
