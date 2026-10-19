import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    justifyContent: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  container: {
    flex: 1,
    padding: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  section: {
    padding: 20,
    borderRadius: 10,
    marginVertical: 10,
    width: "100%",
    maxWidth: 600,
  },
  windowHeader: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#fff",
  },
  formContainer: {
    marginTop: 20,
  },
  inputField: {
    height: 45,
    borderColor: "#ccc",
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
    opacity: 0.8,
  },
  button: {
    backgroundColor: "#f39c12",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  guestButton: {
    backgroundColor: "#0A84FF",
    padding: 13,
    width: 200,
    alignSelf: "center",
    borderRadius: 8,
    marginTop: 60,
    position: "absolute",
    bottom: -100,
  },
  guestText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },

  switchText: {
    color: "#007bff",
    textAlign: "center",
    marginTop: 10,
    fontSize: 16,
  },
  message: {
    color: "#d9534f",
    textAlign: "center",
    marginVertical: 10,
  },
  signUpMain: {
    flex: 1,
    justifyContent: "center",
    width: "100%",
    maxWidth: 600,
  },
  sectionHeader: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#333",
  },
  profilePicUpload: {
    alignItems: "center",
    marginBottom: 20,
  },
  uploadText: {
    fontSize: 16,
    marginBottom: 10,
  },
  profilePicImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  imageContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholder: {
    width: 120,
    height: 120,
    backgroundColor: "#ddd",
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    marginBottom: 20,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  uploadButton: {
    marginTop: 10,
  },
  ageView: {
    flexDirection: "row",
  },
  ageField: {
    width: "83%",
  },
  ageTitle: {
    color: "white",
    fontSize: 16,
    marginBottom: 3,
    width: "15%",
    height: 45,
    lineHeight: 45,
    backgroundColor: "rgba(180, 180, 180, 0.6)",
    marginRight: "2%",
    borderRadius: 8,
    textAlign: "center",
  },
  checkBoxContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  labelContainer: {
    marginLeft: 8,
  },
  label: {
    fontSize: 16,
    color: "white",
  },
  link: {
    color: "#0A84FF",
    textDecorationLine: "underline",
  },
  modalOverlayActive: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "90%",
    maxHeight: "90%",
    borderRadius: 12,
    padding: 16,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  modalText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#333",
  },
  closeButton: {
    marginTop: 16,
    alignSelf: "center",
    backgroundColor: "#0A84FF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    position: "absolute",
    bottom: 20,
  },
  closeButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default styles;
