import { StyleSheet, Dimensions } from "react-native";
const screenWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  container: {
    gap: 50,
  },
  manageFriendsTitle: {
    textAlign: "left",
    fontFamily: "Times New Roman",
    fontSize: 25,
    fontWeight: "900",
    margin: 0,
  },
  title: {
    fontSize: 27,
    marginBottom: 15,
    textAlign: "left",
    color: "white",
  },
  noTitle: {
    fontSize: 13,
    color: "bisque",
  },
  subTitle: {
    color: "white",
    fontFamily: "Times New Roman",
    fontSize: 21,
    marginBottom: 5,
  },
  friendDetails: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 6,
    paddingLeft: 8,
    paddingVertical: 5,
    backgroundColor: "#444",
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    color: "white",
    width: screenWidth - 40,
    height: 40,
  },
  friendName: {
    color: "white",
  },
  friendDetailsH2: {
    margin: 0,
    fontSize: 18,
    color: "white",
    flexGrow: 1,
    fontWeight: "500",
  },
  acceptedRequestText: {
    color: "white",
    fontWeight: 100,
  },
  button: {
    backgroundColor: "#007bff",
    borderRadius: 5,
    alignItems: "center",
    height: 28,
    width: 80,
  },
  buttonText: {
    color: "white",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 28,
  },
  buttonHover: {
    backgroundColor: "#0056b3",
    transform: [{ translateY: -2 }],
  },
  buttonActive: {
    backgroundColor: "#004080",
    transform: [{ translateY: 0 }],
  },
  myDetailsSection: {
    width: "100%",
    flexDirection: "column",
    gap: 10,
  },
  myDetailsText: {
    color: "white",
    fontSize: 20,
    fontFamily: "times",
  },
  myDetail: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.8)",
  },
});

export default styles;
