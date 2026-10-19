import { StyleSheet, Dimensions } from "react-native";
import { globalStyles } from "../../GlobalStyles";
const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    marginTop: 20,
  },
  filmRatingsSection: {
    width: "100%",
    marginBottom: 20,
  },
  noReviews: {
    backgroundColor: "rgba(50, 50, 50, 1)",
    padding: 10,
    borderRadius: 10,
  },
  ratingsTitle: {
    fontSize: width > 768 ? globalStyles.largerTitleHeader : 18,
    color: "darkgrey",
    fontWeight: "500",
    marginBottom: 15,
  },
  ratings: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  starRating: {
    flexDirection: "row",
    alignItems: "center",
  },
  details: {
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 15,
    width: width > 768 ? 170 : "",
  },
  categoryName: {
    fontSize: width > 768 ? 20 : 16,
    color: "cyan",
  },
  categoryRating: {
    fontSize: width > 768 ? 20 : 16,
    color: "cyan",
  },
  descriptions: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "darkslategray",
    marginBottom: 10,
    paddingVertical: 5,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  descriptionText: {
    fontSize: width > 768 ? 21 : 17,
    color: "cyan",
    fontWeight: "400",
    textAlign: "center",
  },
  viewChartTitle: {
    textAlign: "right",
    color: "blue",
    fontSize: 13,
    textDecorationLine: "underline",
  },
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  blurView: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
});
