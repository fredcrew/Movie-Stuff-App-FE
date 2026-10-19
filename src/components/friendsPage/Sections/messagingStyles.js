import { StyleSheet, Dimensions } from "react-native";
import { globalStyles } from "../../../GlobalStyles";
const screenWidth = Dimensions.get("window").width;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 5,
    width: "100%",
    zIndex: 10000,
    maxWidth: globalStyles.desktopWidth,
    margin: "auto",
  },
  messagesScroll: {
    flex: 1,
  },
  messagesContainer: {
    flexGrow: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  message: {
    maxWidth: "60%",
    borderRadius: 10,
    marginVertical: 5,
    padding: 10,
  },
  messageRight: {
    alignSelf: "flex-end",
  },
  messageLeft: {
    alignSelf: "flex-start",
  },
  messageText: {
    color: "whitesmoke",
    fontFamily: "sans-serif",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    borderTopWidth: screenWidth > 600 ? 0 : 1,
    paddingBottom: 10,
    borderTopColor: "darkslategrey",
    backgroundColor:
      screenWidth > 600 ? "transparent" : globalStyles.mainBackground,
    height: 70,
  },
  input: {
    flex: 1,
    height: 35 * globalStyles.largeScreenUpscale,
    borderRadius: 20,
    borderColor: "darkslategray",
    borderWidth: 1,
    paddingHorizontal: 10,
    backgroundColor: "#333",
    color: "white",
  },
  button: {
    marginLeft: 10,
    backgroundColor: globalStyles.buttonColorOne,
    justifyContent: "center",
    alignItems: "center",
    height: 38 * globalStyles.largeScreenUpscale,
    width: 38 * globalStyles.largeScreenUpscale,
    borderRadius: 19,
  },
  sendButton: {
    color: "white",
    transform: "scale(1.5)",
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
});
