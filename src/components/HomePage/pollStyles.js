import { StyleSheet, Dimensions } from "react-native";
import { globalStyles } from "../../GlobalStyles";

const screenWidth = Dimensions.get("window").width;
const numColumns = 2;
const gap = 10;
const answerWidth = (screenWidth - (numColumns + 1) * gap) / numColumns;

const styles = StyleSheet.create({
  container: {
    width: "95%",
    alignSelf: "center",
    paddingHorizontal: 5,
    maxWidth: globalStyles.desktopWidth,
  },
  subtitle: {
    textAlign: "center",
    color: "darkgrey",
    fontSize: 14,
    marginBottom: 5,
    fontWeight: "500",
  },
  question: {
    textAlign: "center",
    color: "white",
    fontSize: 23,
    marginBottom: 20,
    fontFamily: "Roboto",
  },
  answersWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: gap,
    justifyContent: "center",
  },
  answer: {
    width: "48%",
    height: 43,
    borderRadius: 4,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  answerTouchable: {
    width: "100%",
    flex: 1,
  },
  answerText: {
    fontSize: 17,
    fontWeight: "500",
    fontFamily: "Roboto",
    color: "darkslategray",
    zIndex: 1,
    textAlign: "center",
    margin: "auto",
  },
  resultBar: {
    position: "absolute",
    top: 0,
    left: 0,
    height: 43,
    backgroundColor: "rgba(40,40,40,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  resultText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
    lineHeight: 40,
    width: 50,
    margin: "auto",
  },
});

export default styles;
