import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  detailBit: {
    marginBottom: 10,
  },
  detailTitle: {
    fontSize: 13,
    color: "darkgrey",
    fontWeight: "200",
    marginBottom: 5,
  },
  detailContent: {
    fontSize: 17,
    color: "darkgrey",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "darkslategrey",
    paddingVertical: 4,
    flexDirection: "row",
  },
  ptag: {
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 11,
    width: 22,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
    color: "darkcyan",
    marginHorizontal: 5,
  },
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width,
    height: height,
    backdropFilter: "blur(40px)",
    zIndex: 1000,
    padding: 20,
  },
  infoAll: {
    marginTop: "auto",
    marginBottom: "auto",
    width: width * 0.95,
    maxHeight: height * 0.9,
    backgroundColor: "rgba(0,0,0,0.8)",
    borderRadius: 10,
    padding: 20,
  },
  title: {
    color: "darkgrey",
    fontSize: 22,
  },
  description: {
    color: "grey",
    fontSize: 17,
    marginLeft: 5,
    maxWidth: 500,
    marginTop: 0,
  },
  poster: {
    height: 220,
    width: 150,
    borderRadius: 4,
    borderColor: "darkslategray",
    borderWidth: 1,
    marginRight: 10,
  },
  chartTitle: {
    fontSize: 20,
    color: "white",
    marginBottom: 10,
  },
});
