import { StyleSheet, Dimensions } from "react-native";
import { globalStyles } from "../../GlobalStyles";

const { width } = Dimensions.get("window");

const newWidth = width > 768 ? globalStyles.desktopWidth - 310 : width

const styles = StyleSheet.create({
  recentNewsSection: {
    marginVertical: 10,
  },
  header: {
    fontSize: width > 768 ? globalStyles.largerTitleHeader : 18,
    color: "darkgrey",
    fontFamily: globalStyles.fontTwo,
    fontWeight: "500",
    marginBottom: 13,
  },
  recentNewsParent: {
    flexDirection: "row",
    gap: 30,
    overflow: "scroll",
    maxWidth: "100%",
    scrollBehavior: "smooth",
  },
  recentNews: {
    height: 140,
    width: 340,
    backgroundColor: "cadetblue",
    borderRadius: 5,
    flexDirection: "row",
    borderColor: "teal",
    borderWidth: 1,
    marginRight: 15,
  },
  newsImage: {
    width: 210,
    height: 138,
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
  },
  newsDescription: {
    width: newWidth * 0.82 - 200,
    color: "darkslategray",
    fontFamily: globalStyles.fontTwo,
    padding: 3,
    marginLeft: 5,
    marginTop: 0,
    height: 140,
    fontSize: 15,
    fontWeight: "500",
    overflow: "scroll",
  },
});

export default styles;
