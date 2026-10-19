import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  topBar: {
    width: "100%", // Adjust as needed
    marginTop: 0,
    marginHorizontal: "auto",
    alignItems: "center",
    zIndex: 1,
  },
  datasParent: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    width: "100%",
    position: "relative",
    bottom: 30,
  },
  data: {
    alignItems: "center",
  },
  firstData: {
    width: "48%",
  },
  secondData: {
    width: "48%",
  },
  thirdData: {
    alignSelf: "center",
  },
  dataText: {
    color: "white",
    fontFamily: "Times New Roman", // Replace with your font
    fontWeight: "400",
    fontSize: 25,
    margin: 0,
  },
  dataSubtext: {
    color: "darkgrey",
    fontFamily: "Roboto", // Replace with your font
    fontWeight: "400",
    fontSize: 12,
    margin: 0,
  },
});
