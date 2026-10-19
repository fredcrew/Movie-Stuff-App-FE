import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: "#222",
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: 320,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    color: "lightslategray",
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#333",
    color: "white",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 5,
    fontSize: 16,
    marginBottom: 16,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  cancel: {
    backgroundColor: "#555",
    borderRadius: 5,
    paddingVertical: 7,
    paddingHorizontal: 13,
  },
  confirm: {
    backgroundColor: "royalblue",
    borderRadius: 5,
    paddingVertical: 7,
    paddingHorizontal: 13,
  },
  buttonText: {
    color: "white",
    fontWeight: "500",
  },
});

export default styles;
