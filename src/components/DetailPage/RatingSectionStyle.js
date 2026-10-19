import { Dimensions, StyleSheet } from "react-native";
const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  rateButton: {
    width: "100%", // Slightly narrower so it floats nicely below the reviews box
    height: width > 768 ? 50 : 45,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 6,
    backgroundColor: "transparent", // Removes the heavy solid block
    borderColor: "teal", // Keeps your accent color
    borderWidth: 1.5,
    borderRadius: 25,
  },
  rateButtonDisabled: {
    backgroundColor: "#2a2a2a",
    shadowOpacity: 0,
    elevation: 0,
  },
  rateButtonText: {
    color: "white",
    fontSize: width > 768 ? 18 : 16,
    fontWeight: "700", // Slightly bolder
    letterSpacing: 0.5,
  },
  rateButtonTextDisabled: {
    color: "#8a8a8a",
  },
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  blurView: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  ratingSection: {
    width: "100%",
    maxWidth: 800,
    borderRadius: 10,
    elevation: 5,
    position: "relative",
    bottom: "1.5%",
  },
  categoryRatings: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  categoryRating: {
    alignItems: "center",
  },
  categoryName: {
    color: "aliceblue",
    marginTop: 5,
  },
  describeSection: {
    marginVertical: 20,
  },
  describeTitle: {
    fontSize: 17,
    marginBottom: 10,
    color: "white",
  },
  pickerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  picker: {
    height: 35,
    width: "45%",
    backgroundColor: "lightblue",
    color: "aliceblue",
    borderRadius: 10,
    textAlign: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  dropdown: {
    width: "48%",
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "grey",
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 30,
    justifyContent: "center",
  },
  dropdownText: {
    fontSize: 16,
    color: "#000",
  },
  dropdownList: {
    width: "45%",
    borderWidth: 1,
    borderColor: "#ccc",
    height: 300,
    backgroundColor: "grey",
    marginTop: 10,
    marginRight: 0,
  },
  dropdownItem: {
    fontSize: 16,
    padding: 10,
    color: "#000",
    backgroundColor: "grey",
  },
  textarea: {
    height: 125,
    borderColor: "blue",
    borderWidth: 2,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 20,
    padding: 10,
    backgroundColor: "rgba(256, 256, 256, 0.7)",
  },
  submitButton: {
    backgroundColor: "#008CBA",
    borderRadius: 5,
    paddingVertical: 10,
    alignItems: "center",
    marginVertical: 0,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
  },
  advancedSection: {
    marginTop: 20,
    display: "flex",
    flexDirection: "row",
    height: 250,
  },
  advancedTitle: {
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  advancedTitleText: {
    fontSize: 20,
    color: "white",
    marginRight: 3,
  },
  shareTitle: {
    fontSize: 18,
    color: "white",
  },
  advancedDetails: {
    marginTop: 10,
    width: "50%",
  },
  shareOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  ratedSign: {
    alignItems: "center",
    padding: 20,
  },
});
