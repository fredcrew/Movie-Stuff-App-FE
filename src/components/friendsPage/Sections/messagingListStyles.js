import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 30,
    width: "100%",
  },
  friendsList: {
    gap: 10,
  },
  friend: {
    display: "flex",
    flexDirection: "row",
    zIndex: 50,
  },
  friendName: {
    color: "white",
    fontWeight: 500,
    fontSize: 17,
  },
  rhs: {
    width: "76%",
    marginLeft: 10,
  },
  rhsTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  convDate: {
    color: "grey",
  },
  lastConversation: {
    marginTop: 3,
    flexDirection: "row",
  },
  lastConversationSender: {
    color: "grey",
    marginTop: 3,
    fontFamily: "serif",
    fontWeight: 600,
  },
  lastConversationText: {
    color: "grey",
    marginTop: 3,
    fontFamily: "serif",
  },

  popupContainer: {
    position: "absolute",
    top: -10,
    right: "21%",
    width: 200,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.25)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 2000000,
  },

  popupButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 100000000,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.25)",
  },

  popupText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default styles;
