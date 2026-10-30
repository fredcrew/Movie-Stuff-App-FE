import { Dimensions, StyleSheet } from "react-native";
import { globalStyles } from "../../../../GlobalStyles";
const screenWidth = Dimensions.get("window").width;

export const styles = StyleSheet.create({
  profile: {
    width: "100%",
    maxWidth: globalStyles.desktopWidth,
    alignSelf: "center",
    flexDirection: "column",
    gap: 9,
    marginTop: 20,
  },
  topBar: {
    paddingTop: 2,
  },
  settingsEdit: {
    position: "absolute",
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    width: 140,
    height: 50,
    justifyContent: "space-around",
    top: -10,
    zIndex: 10,       // Adds stacking order for iOS
    elevation: 10,    // Adds stacking order for Android
  },
  settings: {
    color: "darkgrey",
    transform: [{ scale: 2 }],
  },
  editButton: {
    backgroundColor: "darkslategray",
    color: "white",
    padding: 6,
    width: 86,
    borderRadius: 3,
    marginRight: -2,
  },
  profileDetails: {
    width: "100%",
    justifyContent: "space-between",
  },
  detail: {
    marginBottom: 20,
  },
  right: {
    textAlign: "right",
  },
  title: {
    fontSize: screenWidth > 600 ? 24 : 19,
    textAlign: "left",
    color: "darkgray",
    fontWeight: "500",
    width: "55%",
  },
  barChart: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    marginTop: 0,
    marginBottom: 5,
  },
  star: {
    color: "yellow",
    transform: [{ scale: 0.5 }],
    margin: 0,
  },
  viewMoreButton: {
    color: "lightblue",
    fontSize: screenWidth > 600 ? 20 : 15,
    textAlign: "right",
    width: 100,
    marginLeft: "auto",
    position: "relative",
    bottom: 20,
  },
  stats: {
    marginTop: 30,
  },
  detailTitle: {
    fontFamily: "Roboto",
    fontWeight: "500",
    fontSize: screenWidth > 600 ? 16 : 12,
    marginBottom: 3,
    color: "darkgray",
  },
  detailText: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "darkslategray",
    paddingVertical: 2,
    width: "100%",
    fontSize: screenWidth > 600 ? 20 : 16,
    color: "darkgray",
    margin: 0,
    fontFamily: globalStyles.fontOne,
  },
  filmsSection: {
    flexDirection: "column",
    justifyContent: "space-around",
  },
  viewAllButton: {
    color: "lightblue",
    fontSize: screenWidth > 600 ? 20 : 16,
    backgroundColor: "transparent",
    borderWidth: 0,
  },
  bigScreenBarTopThree: {
    flexDirection: "row",
    width: "100%",
    marginTop: 10,
  },
  favMovies: {
    width: "100%",
    flexDirection: "row",
    position: "relative",
    justifyContent: "space-between",
    margin: 0,
    alignSelf: "center",
    gap: 5,
  },
  favMovieParent: {
    height: screenWidth / 2.3,
    maxWidth: globalStyles.desktopWidth / 3 - 5,
    aspectRatio: 2 / 3,
    position: "relative",
  },
  favMovieImage: {
    width: "100%",
    height: "100%",
    borderWidth: 1,
    borderColor: "darkslategray",
    borderRadius: 3,
  },
  favMovieNull: {
    width: "100%",
    aspectRatio: 2 / 3,
    backgroundColor: "dimgrey",
    borderWidth: 1,
    borderColor: "darkslategray",
  },

  editOverlay: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -14 }, { translateY: -22 }],
    zIndex: 10,
  },
  dimmedImage: {
    opacity: 0.5,
  },
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
    opacity: 0,
    pointerEvents: "none",
  },
  bar: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalOverlayActive: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
    alignItems: "center",
    pointerEvents: "auto",
  },
  modalContent: {
    backgroundColor: "darkslategrey",
    width: "100%",
    maxWidth: 500,
    height: "55%",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
  },
  modalContentTitle: {
    color: "darkgrey",
    fontFamily: "Roboto",
    fontSize: 22,
    margin: 0,
  },
  modalContentInput: {
    backgroundColor: "darkgrey",
    color: "white",
    width: "70%",
    padding: 6,
    marginVertical: 8,
    fontSize: 16,
    borderRadius: 3,
  },
  results: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  resultImage: {
    width: screenWidth / 4,
    borderWidth: 1,
    borderColor: "green",
    borderRadius: 5,
    aspectRatio: 2 / 3,
  },
  filmSection: {
    marginTop: 30,
  },
  films: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    width: "100%",
  },
  recentFilms: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 5,
  },
  filmImage: {
    width: (screenWidth * 0.93) / 3 - 4.1,
    aspectRatio: 2 / 3,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: "teal",
    maxWidth: globalStyles.desktopWidth / 3 - 6,
    maxHeight: (globalStyles.desktopWidth / 3 - 6) * (3 / 2),
  },
  noProfileSettingsButton: {
    backgroundColor: globalStyles.sectionColor,
    padding: 6,
    borderRadius: 5,
    width: "70%",
    marginHorizontal: "auto",
  },
  noProfileSettingsButtonText: {
    color: "white",
    fontSize: 17,
    textAlign: "center",
  },

  noProfileTitle: {
    color: "#fff",
    textAlign: "center",
    marginVertical: 100,
    fontSize: 18,
    width: "70%",
    marginHorizontal: "auto",
  },

  stats: {
    marginTop: 30,
  },
  statsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end", // Aligns the bottoms of the text so they sit on the same baseline
    marginBottom: 16,
    paddingHorizontal: 2, // Gives a tiny nudge so the text aligns perfectly with the edge of the rounded cards below
  },
  title: {
    fontSize: screenWidth > 600 ? 22 : 22, // Make it significantly larger
    fontWeight: "bold",
    color: "rgb(200, 200, 200)", // Bright white so it commands attention
    letterSpacing: 0.5,
    margin: 0,
  },
  viewMoreButton: {
    color: "#4da8da", // A brighter, punchier modern blue (instead of dull lightblue)
    fontSize: screenWidth > 600 ? 19 : 16,
    fontWeight: "600", // Makes the button text thicker and more clickable-looking
    textAlign: "right",
    marginBottom: 3, // Nudges it up slightly to perfectly baseline-align with the larger "Stats" text
  },
  // The new grid layout
  profileDetails: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10, // Adds clean spacing between rows and columns
  },
  // The individual cards
  statCard: {
    width: "48%", // Takes up half the screen minus the gap
    backgroundColor: "#1e2a38", // A nice modern slate blue/grey card background
    borderRadius: 12, // Soft rounded corners
    padding: 16,
    borderWidth: 1,
    borderColor: "#2c3e50", // Subtle border for depth
  },
  detailTitle: {
    fontFamily: "Roboto",
    fontWeight: "600", // Slightly thicker for readability
    fontSize: screenWidth > 600 ? 13 : 11,
    color: "#8ca0b3", // Muted light-grey/blue color
    letterSpacing: 0.5, // Adds that modern tracking analytic look
    marginBottom: 8,
  },
  detailText: {
    fontSize: screenWidth > 600 ? 26 : 22, // Bigger numbers to make them pop
    color: "#ffffff",
    margin: 0,
    fontFamily: globalStyles.fontOne,
    fontWeight: "bold",
  },
  statUnit: {
    fontSize: screenWidth > 600 ? 16 : 14, // Makes the "Hrs" smaller than the actual number
    color: "#8ca0b3",
    fontWeight: "normal",
  },
});
