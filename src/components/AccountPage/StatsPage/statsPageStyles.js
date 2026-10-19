import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  main: {
    maxWidth: "90%", // Adjust as needed
    width: "100%", // Adjust as needed
    marginHorizontal: "auto",
    marginTop: 40,
  },
  castCrew: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
    justifyContent: "space-between",
    zIndex: 1,
    marginTop: 20,
  },
  title: {
    textTransform: "uppercase",
    fontSize: 15,
    color: "darkslategray",
    fontWeight: "400",
    marginBottom: 10,
  },
  people: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 15,
    position: "relative",
    zIndex: 1,
    width: "100%",
  },
  personAll: {
    zIndex: 10,
  },
  person: {
    alignItems: "center",
    justifyContent: "center",
    width: "21.4%",
    position: "relative",
    zIndex: 1,
  },
  selectedPerson: {
    zIndex: 10000,
  },
  menu: {
    position: "absolute",
    top: 0,
    left: "-4%",
    backgroundColor: "dimgray",
    zIndex: 1000,
    padding: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    shadowColor: "rgba(60, 60, 60, 0.9)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 5,
    width: 80,
    maxHeight: 180,
  },
  images: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
    marginTop: 5,
    // maxHeight: 130,
  },
  // poster: {
  //   width: "100%",
  //   height: 100,
  //   borderRadius: 5,
  // },
  personText: {
    color: "white",
    fontSize: 11,
    fontWeight: "400",
    marginTop: 5,
    textAlign: "center",
  },
  personCount: {
    color: "darkgrey",
    fontSize: 12,
    fontWeight: "400",
    marginTop: 5,
    zIndex: 0,
  },
  personImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    zIndex: 1,
  },
  byMonth: {
    marginTop: 20,
  },
  months: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  month: {
    alignItems: "center",
    width: "fit-content",
  },
  monthText: {
    color: "white",
    fontSize: 16,
    fontWeight: "400",
    marginTop: 5,
  },
  monthCount: {
    color: "darkgrey",
    fontSize: 14,
    fontWeight: "400",
    marginTop: 5,
  },
  section: {
    backgroundColor: "rgb(40, 40, 40)",
    width: "100%",
    padding: 10,
    borderRadius: 10,
    shadowColor: "rgba(60, 40, 40, 0.4)",
    shadowOffset: { width: 3, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 5,
    elevation: 5,
    borderWidth: 1,
    borderColor: "darkslategrey",
  },
  wholeMain: {
    flexDirection: "column",
    gap: 20,
  },

  // Media Queries (React Native doesn't support media queries directly, so we use conditional logic in components)
  smallScreenStyles: {
    castCrew: {
      flexDirection: "column",
    },
    months: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 20,
    },
    month: {
      width: "100%",
    },
    menu: {
      left: "-10%",
      width: 80,
      zIndex: 5,
    },
    images: {
      flexDirection: "column",
      marginBottom: 5,
      marginTop: 0,
      height: 150,
    },
  },

  allPosters: {
    position: "absolute",
    top: 125,
    left: "5%",
    width: "90%",
    borderRadius: 10,
    flexWrap: "wrap",
    gap: 10,
  },
  poster: {
    width: 100,
    height: 150,
    margin: 5,
    borderRadius: 10,
    borderColor: "darkslategrey",
    borderWidth: 1,
  },
});

export default styles;
