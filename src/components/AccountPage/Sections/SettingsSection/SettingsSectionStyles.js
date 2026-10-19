import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  backButton: {
    paddingVertical: 10,
    paddingRight: 15,
  },
  backButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  settingsTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginLeft: 10,
  },
  
  // New Card Layout System
  card: {
    backgroundColor: "#1C1C1E", // Sleek iOS-style dark surface
    borderRadius: 16,
    padding: 20,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#2C2C2E",
  },
  cardTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 20,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 8,
    fontWeight: "600",
    color: "#8E8E93", // Soft muted gray instead of bright aqua
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  input: {
    width: "100%",
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#2C2C2E",
    color: "white",
    fontSize: 16,
    marginBottom: 12,
  },
  
  // Buttons
  changeButton: {
    paddingVertical: 12,
    backgroundColor: "#0A84FF", // A clean, modern primary blue
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  buttonText: {
    color: "white",
    fontSize: 15,
    fontWeight: "600",
  },
  secondaryButton: {
    paddingVertical: 12,
    backgroundColor: "#3A3A3C",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginTop: 10,
  },
  
  // Letterboxd Link Section
  linkContainer: {
    alignItems: "center",
    marginBottom: 30,
    padding: 20,
    backgroundColor: "rgba(10, 132, 255, 0.1)", // Subtle blue tint
    borderRadius: 16,
  },
  linkTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  paragraph: {
    color: "#A0A0A0",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
  link: {
    color: "#0A84FF",
    fontWeight: "bold",
  },

  // Bottom Destructive Actions
  bottomButtons: {
    width: "100%",
    gap: 15,
  },
  standardButton: {
    backgroundColor: "#2C2C2E",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: "rgba(255, 69, 58, 0.15)", // Soft tinted red
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 69, 58, 0.3)",
  },
  deleteButtonText: {
    color: "#FF453A",
    fontSize: 16,
    fontWeight: "600",
  },
  bottomButtonsText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  // Modal styling (Centered and modern)
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#1C1C1E",
    borderRadius: 16,
    padding: 25,
    borderWidth: 1,
    borderColor: "#333",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginBottom: 15,
    textAlign: "center",
  },
  modalText: {
    fontSize: 15,
    color: "#A0A0A0",
    marginBottom: 20,
    textAlign: "center",
    lineHeight: 22,
  },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 15,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#3A3A3C",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  confirmDeleteButton: {
    flex: 1,
    backgroundColor: "#FF453A",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
});