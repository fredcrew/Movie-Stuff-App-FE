import { Dimensions, StyleSheet } from "react-native";
const screenWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  container: { marginTop: 25 },
  title: {
    fontSize: screenWidth > 600 ? 24 : 19,
    color: "darkgray",
    fontWeight: "bold",
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  editButton: {
    color: "royalblue",
    fontSize: 15,
  },
  editToolbar: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  toolbarButton: {
    color: "royalblue",
    fontSize: 15,
    marginHorizontal: 6,
  },
  disabled: {
    opacity: 0.4,
  },
  tagList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginVertical: 14,
  },
  tagPill: {
    backgroundColor: "#2a2a2a",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    color: "white",
    margin: 5,
    fontWeight: 'bold',    
    fontSize: screenWidth > 600 ? 19 : 15,
  },
  selectedTag: {
    backgroundColor: "#444",
    borderColor: "#00bcd4",
    borderWidth: 2,
  },
  posterSection: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 15,
    gap: 10,
  },
  poster: {
    width: "18%",
    height: 100,
    borderRadius: 5,
    marginBottom: 10,
  },
});

export default styles;
