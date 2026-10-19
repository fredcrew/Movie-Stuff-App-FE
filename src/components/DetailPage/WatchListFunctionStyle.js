// import { StyleSheet } from "react-native";

// export const styles = StyleSheet.create({
//   heartSection: {
//     flexDirection: "row",
//     justifyContent: "flex-end",
//     alignItems: "center",
//     padding: 6,
//     paddingHorizontal: 13,
//     gap: 30,
//     backgroundColor: "rgba(255,255,255,0.08)",
//     borderRadius: 30,
//     margin: "auto",
//     alignSelf: "flex-start",
//   },
//   icon: {
//     color: "white",
//     padding: 6,
//   },
//   heart: {
//     fontSize: 40,
//     color: "white",
//     marginHorizontal: 10,
//   },
//   share: {
//     fontSize: 40,
//     color: "white",
//   },
//   backdrop: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   popupContainer: {
//     width: 350,
//     backgroundColor: "#282828",
//     borderRadius: 10,
//     padding: 20,
//     borderColor: "navy",
//     borderWidth: 1,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.3,
//     shadowRadius: 4,
//   },
//   popupTitle: {
//     fontSize: 18,
//     color: "white",
//     textAlign: "center",
//     marginBottom: 10,
//   },
//   watchlistButtons: {
//     flexDirection: "row",
//     justifyContent: "center",
//     flexWrap: "wrap",
//   },
//   watchlistButton: {
//     backgroundColor: "blue",
//     borderRadius: 5,
//     padding: 10,
//     margin: 5,
//   },
//   watchlistButtonText: {
//     color: "white",
//     fontSize: 16,
//   },
//   selectedWatchlistButton: {
//     backgroundColor: "navy",
//   },
//   popupButtons: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 15,
//   },
//   cancelButton: {
//     padding: 10,
//     backgroundColor: "#555",
//     color: "white",
//     borderRadius: 5,
//   },
//   submitButton: {
//     padding: 10,
//     backgroundColor: "#77dd77",
//     color: "white",
//     borderRadius: 5,
//   },
// });

import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  heartSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    gap: 20, // Tightened gap so buttons don't feel too detached
    backgroundColor: "rgba(255, 255, 255, 0.12)", // Slightly more visible bubble
    borderRadius: 20,
    alignSelf: "flex-start",
    marginTop: 10,
  },
  icon: {
    color: "white",
  },
  share: {
    justifyContent: "center",
    alignItems: "center",
  },
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)", // Crucial for fading out the UI behind the modal
  },
  popupContainer: {
    width: "85%",
    maxWidth: 350,
    backgroundColor: "#1e1e1e", // Slightly softer dark grey
    borderRadius: 12,
    padding: 20,
    borderColor: "teal", // Matches your app's theme better than navy
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 8,
  },
  popupTitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "white",
    textAlign: "center",
    marginBottom: 15,
  },
  watchlistButtons: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  watchlistButton: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  selectedWatchlistButton: {
    backgroundColor: "teal",
  },
  watchlistButtonText: {
    color: "white",
    fontSize: 15,
    fontWeight: "400",
  },
  popupButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
    gap: 15,
  },
  cancelButtonWrapper: {
    flex: 1,
  },
  submitButtonWrapper: {
    flex: 1,
  },
  cancelButton: {
    padding: 12,
    backgroundColor: "#3a3a3a",
    color: "white",
    borderRadius: 8,
    textAlign: "center",
    fontWeight: "600",
    overflow: "hidden",
  },
  submitButton: {
    padding: 12,
    backgroundColor: "teal",
    color: "white",
    borderRadius: 8,
    textAlign: "center",
    fontWeight: "600",
    overflow: "hidden",
  },
});
