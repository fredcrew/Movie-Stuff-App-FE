// import { StyleSheet, Dimensions } from "react-native";
// import { globalStyles } from "../../GlobalStyles";
// const { width } = Dimensions.get("window");

// export const styles = StyleSheet.create({
//   castCrewNav: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     marginBottom: 16,
//     backgroundColor: "rgba(50, 50, 50, 0.8)",
//     borderRadius: 5,
//     height: width > 768 ? 45 : 40,
//     alignItems: "center",
//   },
//   navButton: {
//     width: "28%",
//     borderRadius: 5,
//     borderColor: globalStyles.buttonColorOne,
//     borderWidth: 3,
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 4,
//     height: width > 768 ? 33 : "",
//   },
//   navText: {
//     fontSize: width > 768 ? 14 : 12,
//     color: "white",
//     textAlign: "center",
//   },
//   activeButton: {
//     backgroundColor: "#007BFF",
//   },
//   result: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderBottomWidth: 1,
//     borderTopWidth: 1,
//     borderStyle: "solid",
//     paddingVertical: 5,
//     borderColor: "darkslategrey",
//   },
//   resultImage: {
//     width: width > 768 ? 65 : 50,
//     aspectRatio: 1 / 1,
//     marginRight: 12,
//     borderRadius: 10,
//   },
//   resultName: {
//     fontSize: width > 768 ? 21 : 16,
//     color: "darkgrey",
//     fontWeight: "bold",
//   },
//   resultCharacter: {
//     fontSize: width > 768 ? 19 : 14,
//     color: "#ccc",
//   },
//   detailsTitle: {
//     fontSize: 18,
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
//   },
//   detailContent: {
//     fontSize: width > 768 ? 25 : 17,
//     color: "darkgrey",
//     fontWeight: "200",
//     flexDirection: "row",
//     paddingVertical: 5,
//   },
//   personBackdrop: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   blurView: {
//     flex: 1,
//     width: "100%",
//   },
//   person: {
//     borderRadius: 8,
//     width: globalStyles.contentWidth,
//     maxWidth: globalStyles.desktopWidth,
//     marginHorizontal: "auto",
//     marginTop: 55,
//   },
//   personTop: {
//     flexDirection: "row",
//   },
//   personImage: {
//     width: 150 * globalStyles.largeScreenUpscale,
//     aspectRatio: 2 / 3,
//     borderRadius: 5,
//     marginRight: 8,
//     borderColor: "teal",
//     borderWidth: 1,
//   },
//   personInfo: {
//     flex: 1,
//   },
//   personName: {
//     fontSize: 22 * globalStyles.largeScreenUpscale,
//     color: "#fff",
//     fontWeight: "bold",
//   },
//   personDep: {
//     fontSize: 19 * globalStyles.largeScreenUpscale,
//     color: "#aaa",
//     marginBottom: 8,
//   },
//   personBirthday: {
//     fontSize: 17 * globalStyles.largeScreenUpscale,
//     color: "#aaa",
//     marginBottom: 8,
//   },
//   h1Title: {
//     color: "darkgrey",
//     fontFamily: globalStyles.fontTwo,
//     fontSize: 21 * globalStyles.largeScreenUpscale,
//     fontWeight: "bold",
//     marginTop: 10,
//   },
//   personBio: {
//     fontSize: 14 * globalStyles.largeScreenUpscale,
//     color: "#ccc",
//     marginBottom: 16,
//   },
//   knownFor: {
//     marginBottom: 16,
//     flexDirection: "row",
//     flexWrap: "wrap",
//     gap: 10,
//   },
//   knownForMovie: {
//     alignItems: "center",
//   },
//   knownForImage: {
//     width: 114 * (globalStyles.largeScreenUpscale - 0.05),
//     borderRadius: 5,
//     marginBottom: 8,
//     borderColor: "teal",
//     borderWidth: 1,
//     height: 170 * (globalStyles.largeScreenUpscale - 0.05),
//   },
//   knownForTitle: {
//     fontSize: 14,
//     color: "#fff",
//     textAlign: "center",
//   },
//   personImages: {
//     marginBottom: 16,
//   },
//   personImageThumbnail: {
//     width: 80,
//     height: 80,
//     borderRadius: 8,
//     marginRight: 8,
//   },
//   noPersonDetails: {
//     color: "#fff",
//     textAlign: "center",
//     fontSize: 16,
//   },
// });
import { Dimensions, StyleSheet } from "react-native";
import { globalStyles } from "../../GlobalStyles";
const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  castCrewSection: {
    flex: 1,
    marginTop: 10,
  },
  castCrewNav: {
    flexDirection: "row",
    backgroundColor: "rgba(30, 30, 30, 0.8)", // Darker, cleaner background
    borderRadius: 8,
    padding: 4, // Gives a nice inner padding for the pill tabs
    marginBottom: 10,
  },
  navButton: {
    flex: 1, // Automatically spaces them out evenly
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: "transparent", // No more heavy borders
  },
  activeButton: {
    backgroundColor: "teal", // Matches your app's accent color
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  navText: {
    fontSize: width > 768 ? 16 : 14,
    color: "darkgrey",
    fontWeight: "500",
  },
  activeNavText: {
    color: "white", // Text pops when active
    fontWeight: "600",
  },
  results: {
    flex: 1,
  },
  result: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "rgba(47, 79, 79, 0.4)",
  },
  resultImage: {
    width: width > 768 ? 65 : 50,
    aspectRatio: 1 / 1,
    marginRight: 15,
    borderRadius: 10,
  },
  resultTextContainer: {
    flex: 1,
  },
  resultName: {
    fontSize: width > 768 ? 18 : 16,
    color: "azure",
    fontWeight: "600",
  },
  resultCharacter: {
    fontSize: width > 768 ? 16 : 14,
    color: "lightgrey",
    marginTop: 2,
  },
  emptyText: {
    color: "white",
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
  },
  detailBit: {
    marginVertical: 8,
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
  },
  detailContent: {
    fontSize: width > 768 ? 20 : 16,
    color: "lightgrey",
    fontWeight: "300",
  },

  // Modal Styles
  personBackdrop: {
    flex: 1,
  },
  blurView: {
    flex: 1,
    justifyContent: "flex-end", // Pushes the modal to the bottom like a native iOS sheet
  },
  personModalContainer: {
    backgroundColor: "#1a1a1a", // Solid background for the sheet itself
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: "85%", // Covers most of the screen but leaves the top visible
    paddingTop: 20,
    paddingHorizontal: 15,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  person: {
    flex: 1,
  },
  personTop: {
    flexDirection: "row",
    marginBottom: 15,
  },
  personImage: {
    width: width > 768 ? 150 : 110,
    aspectRatio: 2 / 3,
    borderRadius: 6,
    marginRight: 15,
    borderColor: "teal",
    borderWidth: 1,
  },
  personInfo: {
    flex: 1,
    justifyContent: "center",
  },
  personName: {
    fontSize: width > 768 ? 26 : 22,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 5,
  },
  personDep: {
    fontSize: width > 768 ? 18 : 16,
    color: "teal", // Accent color for department
    fontWeight: "500",
    marginBottom: 5,
  },
  personBirthday: {
    fontSize: width > 768 ? 16 : 14,
    color: "#aaa",
  },
  h1Title: {
    color: "azure",
    fontFamily: globalStyles.fontTwo,
    fontSize: width > 768 ? 24 : 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },
  personBio: {
    fontSize: width > 768 ? 16 : 14,
    color: "lightgrey",
    lineHeight: 20,
  },
  knownFor: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  knownForMovie: {
    alignItems: "center",
  },
  knownForImage: {
    width: width > 768 ? 120 : 90,
    aspectRatio: 2 / 3,
    borderRadius: 6,
    borderColor: "rgba(0, 128, 128, 0.5)",
    borderWidth: 1,
  },
  noPersonDetails: {
    color: "#aaa",
    fontSize: 16,
  },
});
