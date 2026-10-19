import { StyleSheet } from "react-native";
import { globalStyles } from "../../../../GlobalStyles";

const styles = StyleSheet.create({
  container: {
    marginBottom: 100,
  },
  watchlistTitle: {
    width: "90%", // Adjust as needed
    maxWidth: 1200, // Adjust as needed
    // marginHorizontal: "auto",
    textAlign: "left",
    marginTop: 30,
    fontSize: 20,
    fontFamily: globalStyles.fontTwo,
    color: "darkgray",
    marginBottom: 7,
  },
  watchlistContainer: {
    width: "100%",
    maxWidth: 1200,
    marginHorizontal: "auto",
    borderRadius: 5,
  },
  nav: {
    height: 60,
    flexDirection: "row",
    gap: 15,
    alignItems: "center",
    width: "100%",
    backgroundColor: globalStyles.sectionColor,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  navButton: {
    padding: 10,
    borderWidth: 2,
    borderColor: globalStyles.buttonColorTwo,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    minWidth: "fit-content",
  },
  navButtonText: {
    color: "white",
    fontSize: 13,
  },
  activeNavButton: {
    backgroundColor: globalStyles.buttonColorHover,
  },
  addWatchlistButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderColor: globalStyles.buttonColorTwo,
    height: 40,
    borderRadius: 10,
    paddingHorizontal: 10,
    minWidth: "fit-content",
  },
  addWatchlistText: {
    color: "white",
    fontSize: 13,
    marginRight: 4,
  },
  noWatchlistsText: {
    color: "white",
  },
  deleteButton: {
    borderWidth: 1,
    borderColor: globalStyles.accentColor,
    height: 40,
    width: 150,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
    marginVertical: 15,
    marginRight: 10,
  },
  deleteButtonText: {
    color: "white",
    fontSize: 13,
  },
  watchlistFilms: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    backgroundColor: globalStyles.sectionColor,
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
  blurView: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  modalContent: {
    width: 340,
    height: 160,
    backgroundColor: "#333",
    borderRadius: 8,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    color: "white",
    marginBottom: 16,
    textAlign: "center",
  },
  modalInput: {
    width: "100%",
    padding: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#555",
    borderRadius: 4,
    backgroundColor: "#555",
    color: "white",
  },
  modalButtonGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  modalButton: {
    padding: 8,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: globalStyles.buttonColorOne,
  },
  cancelButton: {
    backgroundColor: "#ff6961",
  },
  createButton: {
    backgroundColor: "#77dd77",
  },
  modalButtonText: {
    color: "white",
  },
});

export default styles;
