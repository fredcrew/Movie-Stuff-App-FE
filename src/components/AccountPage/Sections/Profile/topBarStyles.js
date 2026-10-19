import { Dimensions, Platform, StyleSheet } from "react-native";
import { globalStyles } from "../../../../GlobalStyles";

const { width } = Dimensions.get("window");
const scale = globalStyles.largeScreenUpscale || 1;

const styles = StyleSheet.create({
  navBar: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center", // Ensures full vertical alignment between Left Block and Right Block
    marginTop: Platform.OS === "android" ? 16 * scale : 8 * scale,
    paddingHorizontal: 4 * scale,
  },
  profName: {
    flexDirection: "row",
    alignItems: "center", // Vertically centers profile avatar with username/followers stack
    flex: 1,
    marginRight: 8 * scale,

  },
  userDetails: {
    marginLeft: 10 * scale,
    justifyContent: "center",
  },
  nameText: {
    fontFamily: globalStyles.fontTwo,
    color: "#FFFFFF",
    fontSize: 25 * scale,
    fontWeight: "700",
    lineHeight: 28 * scale, // Keeps line heights tight to line up nicely
  },
  followingContainer: {
    flexDirection: "row",
    gap: 12 * scale,
    marginTop: 4 * scale,
    alignItems: "center",
  },
  statGroup: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4 * scale,
  },
  followNumber: {
    color: "#FFFFFF",
    fontSize: 15 * scale,
    fontWeight: "600",
  },
  followText: {
    color: "#A1A1AA",
    fontSize: 14 * scale,
  },

  /* --- Right Side Stats Tweaks --- */
  navBarStatsContainer: {
    width: 130 * scale, // Gives slightly more room for paging/text
    justifyContent: "center",
    alignItems: "center",
  },
  navBarStats: {
    alignItems: "center",
  },
  navBarStat: {
    justifyContent: "center",
    alignItems: "center",
    width: 130 * scale,
  },
  statNumber: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 27 * scale, // Bumped up slightly to balance username height
    fontWeight: "700",
    lineHeight: 30 * scale,
  },
  yearNumber: {
    fontSize: width > 600 ? 27 * scale : 22 * scale,
  },
  statLabel: {
    color: "#A1A1AA",
    textAlign: "center",
    fontSize: 14 * scale, // Scaled up to match 'Following / Followers' scale
    marginTop: 2 * scale,
  },
});

export default styles;