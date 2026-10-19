// import { StyleSheet, Dimensions } from "react-native";
// import { globalStyles } from "../../GlobalStyles";
// const { width } = Dimensions.get("window");

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     width: "95%",
//     maxWidth: globalStyles.desktopWidth,
//     marginHorizontal: "auto",
//     marginTop: 7,
//   },
//   posterSection: {
//     flexDirection: "row",
//     height: width > 768 ? 300 : 210,
//     zIndex: 2,
//   },
//   poster: {
//     width: width > 768 ? 200 : 140,
//     aspectRatio: 2 / 3,
//     resizeMode: "cover",
//     borderRadius: 2,
//     borderWidth: 1,
//     borderColor: "teal",
//   },
//   youGaveTitle: {
//     fontSize: 18,
//     width: "100%",
//     textAlign: "right",
//     color: "white",
//   },
//   topDetails: {
//     marginLeft: 5,
//     flex: 1,
//   },
//   title: {
//     color: "azure",
//     opacity: 0.9,
//     fontSize: width > 768 ? 45 : 25,
//   },
//   yearDirector: {
//     flexDirection: "row",
//     gap: 8,
//     width: "70%",
//     color: "white",
//   },
//   year: {
//     color: "white",
//     fontSize: width > 768 ? 23 : 14,
//   },
//   director: {
//     color: "white",
//     fontSize: width > 768 ? 23 : 14,
//   },
//   dot: {
//     color: "darkgrey",
//   },
//   detailsGrid: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 15,
//   },
//   scoreItem: {
//     alignItems: "center",
//     borderRadius: 6,
//     height: "auto",
//   },
//   scoreTitle: {
//     fontSize: width > 768 ? 28 : 16,
//     fontWeight: "bold",
//     color: "aqua",
//     marginBottom: 5,
//   },
//   scoreContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   bucket: {
//     width: width > 768 ? 50 : 33,
//     aspectRatio: 1 / 1,
//     resizeMode: "cover",
//     position: "relative",
//   },
//   scoreValue: {
//     fontSize: width > 768 ? 38 : 28,
//     color: "white",
//     marginLeft: 5,
//   },
//   overviewContainer: {
//     width: "100%",
//     marginTop: 4,
//     height: width > 768 ? "fit-content" : 100,
//     overflow: "hidden",
//   },
//   expanded: {
//     height: "fit-content",
//   },
//   tagline: {
//     color: "lightgrey",
//     fontSize: width > 768 ? 26 : 19,
//     fontFamily: globalStyles.fontTwo,
//   },
//   overviewText: {
//     color: "lightgrey",
//     width: "95%",
//     fontSize: width > 768 ? 19 : 14,
//   },
//   fadeOverlay: {
//     position: "absolute",
//     bottom: 0,
//     width: "100%",
//     height: 30,
//     opacity: width > 768 ? 0 : 1,
//   },
//   detailsSection: {
//     width: "100%",
//     marginTop: 20,
//   },
//   detailsTitle: {
//     fontSize: width > 768 ? globalStyles.largerTitleHeader : 18,
//     color: "darkgrey",
//     fontWeight: "400",
//     marginBottom: 10,
//   },
//   detailBit: {
//     marginVertical: 10,
//   },
//   detailTitle: {
//     fontSize: width > 768 ? 19 : 13,
//     color: "darkgrey",
//     fontWeight: "200",
//     marginBottom: 5,
//   },
//   detailContentContainer: {
//     borderTopWidth: 1,
//     borderBottomWidth: 1,
//     borderColor: "darkslategray",
//     borderStyle: "solid",
//     flexDirection: "row",
//     gap: 15,
//   },
//   detailContent: {
//     fontSize: width > 768 ? 25 : 17,
//     color: "darkgrey",
//     fontWeight: "200",
//     flexDirection: "row",
//     paddingVertical: 5,
//   },
//   largeScreenYTVideoSection: {
//     display: "flex",
//   },
//   movieVideo: {
//     height: 250,
//     marginTop: 20,
//   },
//   fullScreen: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   blurView: {
//     flex: 1,
//     width: "100%",
//     height: "100%",
//   },
//   genreFilmsContainer: {
//     flex: 1,
//     width: "100%",
//     maxWidth: 770,
//     marginHorizontal: "auto",
//   },
//   genreHeader: {
//     color: "white",
//     fontSize: width > 768 ? 30 : 23,
//     marginTop: 40,
//     marginLeft: width > 768 ? 0 : 20,
//     marginBottom: 10,
//   },
//   posterImage: {
//     width: width > 768 ? 180 : 110,
//     aspectRatio: 2 / 3,
//     borderRadius: 3,
//   },
//   filmsContainer: {
//     flexWrap: "wrap",
//     width: "100%",
//     flexDirection: "row",
//     gap: 15,
//     justifyContent: "center",
//   },
// });

// export default styles;

import { Dimensions, StyleSheet } from "react-native";
import { globalStyles } from "../../GlobalStyles";

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    width: "95%",
    maxWidth: globalStyles.desktopWidth,
    alignSelf: "center",
    marginTop: 15,
    paddingBottom: 40,
  },
  posterSection: {
    flexDirection: "row",
    height: width > 768 ? 300 : 202,
    zIndex: 2,
    marginBottom: 0,
  },
  poster: {
    width: width > 768 ? 200 : 135,
    aspectRatio: 2 / 3,
    resizeMode: "cover",
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "teal",
  },
  topDetails: {
    marginLeft: 12,
    flex: 1,
    justifyContent: "space-between", // Pushes the bookmark buttons to the bottom naturally
  },
  title: {
    color: "azure",
    opacity: 0.95,
    fontSize: width > 768 ? 40 : 24,
    fontWeight: "500",
  },
  yearDirector: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  year: {
    color: "lightgrey",
    fontSize: width > 768 ? 20 : 14,
  },
  director: {
    color: "lightgrey",
    fontSize: width > 768 ? 20 : 14,
    flexShrink: 1, // Prevents long names from pushing off screen
  },
  dot: {
    color: "darkgrey",
    marginHorizontal: 4,
  },
  detailsGrid: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: 25,
    marginTop: 10,
  },
  scoreItem: {
    alignItems: "flex-start",
  },
  scoreTitle: {
    fontSize: width > 768 ? 20 : 15,
    fontWeight: "bold",
    color: "aqua",
    marginBottom: 2,
  },
  scoreContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  bucket: {
    aspectRatio: 1 / 1,
    resizeMode: "contain",
  },
  scoreValue: {
    fontSize: width > 768 ? 32 : 24,
    color: "white",
    marginLeft: 6,
    fontWeight: "500",
  },
  overviewContainer: {
    width: "100%",
    marginTop: 10,
    position: "relative",
  },
  tagline: {
    color: "lightgrey",
    fontSize: width > 768 ? 24 : 19,
    fontFamily: globalStyles.fontTwo,
    marginBottom: 5,
    fontWeight: "400",
  },
  overviewText: {
    color: "lightgrey",
    fontSize: width > 768 ? 18 : 14,
    lineHeight: 20,
  },
  fadeOverlayWrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  fadeOverlay: {
    height: 40,
    width: "100%",
  },
  detailsSection: {
    width: "100%",
    marginTop: 25,
  },
  detailsTitle: {
    fontSize: width > 768 ? 24 : 18,
    color: "lightgrey",
    fontWeight: "400",
    marginBottom: 8,
  },
  detailBit: {
    marginVertical: 4,
  },
  detailTitle: {
    fontSize: width > 768 ? 16 : 12,
    color: "darkgrey",
    fontWeight: "300",
    marginBottom: 2,
    textTransform: "uppercase",
  },
  detailContentContainer: {
    borderBottomWidth: 0.5,
    borderColor: "rgba(47, 79, 79, 0.5)",
    paddingBottom: 6,
    flexGrow: 0
  },
  scrollContentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, 
  },
  detailContent: {
    fontSize: width > 768 ? 20 : 16,
    color: "lightgrey",
    fontWeight: "300",
    display: 'flex',
  },
});

export default styles;
