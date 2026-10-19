import { StyleSheet, Dimensions, Platform } from "react-native";
import { globalStyles } from "../../GlobalStyles";
const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: globalStyles.contentWidth,
    maxWidth: globalStyles.desktopWidth,
    marginHorizontal: "auto",
  },
  navBar: {
    marginHorizontal: "auto",
    marginTop: Platform.OS === "android" ? 40 : 20,
    flexDirection: "row",
    justifyContent: "space-between",
    height: 65 * globalStyles.largeScreenUpscale,
    width: "100%",
  },
  profName: {
    flexDirection: "row",
    alignItems: "center",
  },
  nameText: {
    fontFamily: globalStyles.fontTwo,
    color: "white",
    marginLeft: 5 * globalStyles.largeScreenUpscale,
    fontSize: 25 * globalStyles.largeScreenUpscale,
  },
  statNumber: {
    color: "white",
    textAlign: "center",
    fontSize: 26 * globalStyles.largeScreenUpscale,
  },
  statLabel: {
    color: "darkgrey",
    textAlign: "center",
    fontSize: 16 * globalStyles.largeScreenUpscale,
    marginTop: 5,
  },
  navContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginVertical: 20,
    marginBottom: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "darkslategray",
    marginHorizontal: "auto",
    paddingVertical: 5,
  },
  navButton: {
    paddingVertical: 5 * globalStyles.largeScreenUpscale,
    paddingHorizontal: 15 * globalStyles.largeScreenUpscale,
    borderRadius: 7,
  },
  navButtonText: {
    fontSize: 16 * globalStyles.largeScreenUpscale,
  },
  activeNavButton: {
    backgroundColor: "grey",
  },
  activeText: {
    color: "white",
  },
  inactiveText: {
    color: "darkgrey",
  },
  navBarStatsContainer: {
    width: width < 768 ? 110 * globalStyles.largeScreenUpscale : "",
    height: 60 * globalStyles.largeScreenUpscale,
    marginTop: 5,
  },
  navBarStats: {
    gap: 15 * globalStyles.largeScreenUpscale,
    width: 220 * globalStyles.largeScreenUpscale,
  },
  navBarStat: {
    color: "white",
  },
  navBarStatHeader: {
    textAlign: "center",
    fontSize: 23 * globalStyles.largeScreenUpscale,
    marginVertical: 5,
  },
  navBarStatContent: {
    fontSize: 17 * globalStyles.largeScreenUpscale,
    fontFamily: globalStyles.fontTwo,
    color: "darkgrey",
    textAlign: "center",
  },
  backProfileButton: {
    marginTop: 30,
    backgroundColor: "dimgrey",
    padding: 9,
    width: "fit-content",
    borderRadius: 5,
    alignSelf: "flex-start",
    marginLeft: 10,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  backProfileText: {
    color: "lightblue",
    fontSize: 13,
    width: "fit-content",
  },
  newConversationView: {
    position: "absolute",
    top: "45%",
    left: "50%",
    transform: [{ translateX: -125 }, { translateY: -60 }],
    borderRadius: 18,
    width: 250,
    maxWidth: "80%",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 10,
  },
  gradientBackground: {
    flex: 1,
    width: "100%",
    height: "100%",
    borderRadius: 18,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  newConversationText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 22,
  },
  loginPageButton: {
    marginTop: 50,
    backgroundColor: "rgba(255,255,255,0.15)",
    width: "100%",
    height: 35,
    borderRadius: 10,
    borderColor: "rgba(255,255,255,0.5)",
    borderWidth: 1,
  },
  loginPageText: {
    color: "white",
    fontWeight: 400,
    textAlign: "center",
    lineHeight: 35,
  },
});

export default styles;
