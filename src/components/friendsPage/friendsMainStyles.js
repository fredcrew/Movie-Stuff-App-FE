import { Dimensions, Platform, StyleSheet } from "react-native";
import { globalStyles } from "../../GlobalStyles";
const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    maxWidth: globalStyles.desktopWidth,
    margin: "auto",
  },
  topSection: {
    width: "98%",
    height: 50 * globalStyles.largeScreenUpscale,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10 * globalStyles.largeScreenUpscale,
    zIndex: 1100,
    position: "relative",
    marginTop: Platform.OS === "android" ? 30 : 3,
    backgroundColor: "#2D2D34",
    marginHorizontal: "auto",
    borderRadius: 10,
  },
  profilePicture: {
    width: 45 * globalStyles.largeScreenUpscale,
    height: 45 * globalStyles.largeScreenUpscale,
    borderRadius: 22.5,
    marginRight: 10,
  },
  lhsButton: {
    marginRight: 10,
    backgroundColor: "darkslategrey",
    paddingVertical: 6 * globalStyles.largeScreenUpscale,
    paddingHorizontal: 18 * globalStyles.largeScreenUpscale,
    borderRadius: 30,
    color: "white",
    width: 140 * globalStyles.largeScreenUpscale,
    textAlign: "center",
  },
  friendNames: {
    flexDirection: "row",
    height: 45,
    justifyContent: "center",
    width: "95%",
    marginHorizontal: "auto",
  },
  backProfileButton: {
    marginTop: 10,
    backgroundColor: "dimgrey",
    padding: 7,
    width: "fit-content",
    borderRadius: 5,
    alignSelf: "flex-start",
    marginLeft: width < 900 ? 10 : "19.5%",
    marginBottom: width < 900 ? 5 : -10,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  backProfileText: {
    color: "lightblue",
    fontSize: 13,
    width: "fit-content",
  },
  friendName: {
    marginRight: 10,
    paddingVertical: 3 * globalStyles.largeScreenUpscale,
    width: 130 * globalStyles.largeScreenUpscale,
    borderRadius: 5,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    height: 30,
    marginVertical: "auto",
  },
  friendNameText: {
    color: "white",
  },
  input: {
    height: 30 * globalStyles.largeScreenUpscale,
    width: 200 * globalStyles.largeScreenUpscale,
    paddingLeft: 7 * globalStyles.largeScreenUpscale,
    borderRadius: 30,
    backgroundColor: "darkslategrey",
    color: "white",
  },
  addFriendsSection: {
    position: "relative",
  },
  dropdown: {
    position: "absolute",
    backgroundColor: "darkslategrey",
    width: "100%",
    borderRadius: 5,
    padding: 5 * globalStyles.largeScreenUpscale,
    top: 30 * globalStyles.largeScreenUpscale,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  dropdownText: {
    color: "white",
    fontSize: 15 * globalStyles.largeScreenUpscale,
    width: "70%",
  },
  bottomSections: {
    width: globalStyles.contentWidth,
    height: "73%",
    marginHorizontal: "auto",
    borderRadius: 10,
    flexDirection: "row",
    flex: 1,
    zIndex: 10,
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
  // --- NEW HEADER WRAPPERS ---
  headerWrapper: {
    paddingBottom: 10,
    zIndex: 10,
  },
  friendScrollWrapper: {
    marginTop: 15,
    height: 40,
  },

  // --- UPDATED FRIEND TOGGLE PILLS ---
  friendNames: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15, // Gives space at the edges when scrolling
    gap: 10, // Native spacing between pills
    margin: "auto",
  },
  friendName: {
    paddingVertical: 8,
    paddingHorizontal: 20, // Hugs the text dynamically based on name length
    borderRadius: 20, // Perfect pill shape
    justifyContent: "center",
    alignItems: "center",
  },
  friendNameActive: {
    backgroundColor: "teal", // Matches your new active button branding
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  friendNameInactive: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  friendNameText: {
    fontSize: 14,
  },
  friendNameTextActive: {
    color: "white",
    fontWeight: "bold",
  },
  friendNameTextInactive: {
    color: "lightgrey",
    fontWeight: "500",
  },
});
