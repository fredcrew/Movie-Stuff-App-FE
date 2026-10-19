import { StyleSheet, Dimensions } from "react-native";
const {width} = Dimensions.get('window')
import {globalStyles} from '../../GlobalStyles'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    marginVertical: 10,
  },
  header: {
    fontSize: width > 768 ? globalStyles.largerTitleHeader : 18,
    color: "darkgrey",
    fontWeight: "500",
    marginBottom: 6,
  },
  review: {
    width: 340,
    backgroundColor: "rgba(100, 100, 100, 0.8)",
    borderRadius: 5,
    padding: 10,
    borderColor: "teal",
    borderWidth: 1,
    marginRight: 15,
    zIndex: 100,
  },
  topSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  profilePicture: {
    marginRight: 10,
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
    flex: 1,
    color: "darkgrey",
  },
  rating: {
    flexDirection: "row",
  },
  reviewText: {
    fontSize: 15,
    color: "cyan",
  },
  noReviews: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
    marginBottom: 20,
  },
  overlayContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  blurView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "rgba(100, 100, 100, 0.8)",
    borderRadius: 10,
    padding: 20,
    width: "90%",
  },
  likeSection: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
    backgroundColor: "darkslategrey",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
  },
  commentSection: {
    justifyContent: "space-around",
    marginTop: 20,
    backgroundColor: "darkslategrey",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
  },
  commentTitle: {
    color: "grey",
    fontSize: 17,
  },
  commentInput: {
    backgroundColor: "rgba(0, 255, 255, 0.6)",
    borderRadius: 10,
    height: 60,
    padding: 5,
    marginVertical: 5,
  },
  submitbutton: {
    backgroundColor: "lightblue",
    padding: 4,
    width: 110,
    borderRadius: 10,
    marginTop: 10,
  },
  likeIconYellow: {
    fontSize: 30,
    color: "#fbc02d",
  },
  likeIconGreen: {
    fontSize: 30,
    color: "red",
  },
  likeIconRed: {
    fontSize: 30,
    color: "#f44336",
  },
  questionIcon: {
    fontSize: 30,
    color: "#2196f3",
  },
});
