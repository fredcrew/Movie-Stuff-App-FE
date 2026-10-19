import { Dimensions, StyleSheet } from "react-native";
import { globalStyles } from "../../GlobalStyles";

const { width } = Dimensions.get("window");
const desktopW = globalStyles.desktopWidth / 2 - 20;

export const styles = StyleSheet.create({
  container: {
    maxWidth: globalStyles.desktopWidth + 100,
    width: "100%",
    marginHorizontal: "auto",
    display: "flex",
    gap: 50,
  },
  section: {
    height: width > 768 ? 260 : 240,
    overflowX: "scroll",
    position: "relative",
    width: "100%",
    flexDirection: "row",
    gap: 10,
  },
  sectionHeader: {
    color: "cyan",
    marginTop: 60,
    marginBottom: 8,
    fontSize: width > 768 ? 19 : 17,
    marginLeft: 3,
  },
  movieCard: {
    width: width / 2 - 20,
    margin: 10,
  },
  poster: {
    width: "100%",
    height: 200,
    borderRadius: 5,
  },
  movieTitle: {
    fontSize: 14,
    color: "beige",
    textAlign: "center",
    marginVertical: 5,
  },
  introMain: {
    textAlign: "center",
    fontSize: 24,
    color: "aliceblue",
    opacity: 0.9,
    marginBottom: 20,
  },
  introTitle: {
    fontSize: 32,
    marginBottom: 0,
    lineHeight: 40,
  },
  introSubtitle: {
    fontSize: 20,
    justifyContent: "space-between",
    marginBottom: 20,
  },
  upcomingHeader: {
    marginTop: 120,
    marginBottom: 10,
    fontSize: 24,
    fontWeight: "bold",
  },
  newsList: {
    width: "98%",
    margin: 0,
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 20,
    marginTop: 20,
    marginBottom: 90
  },
  newsItem: {
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    height: 300,
    width: width > 768 ? desktopW + 50 : width / 2 - 20,
    marginBottom: 20,
  },
  newsImage: {
    width: "100%",
    height: 150,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  newsContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(70, 70, 70, 1)",
    color: "#fff",
    padding: 10,
    textAlign: "center",
  },
  newsTitle: {
    fontSize: width > 768 ? 18 : 15,
    marginBottom: 5,
    color: "cyan",
  },
  newsDescription: {
    fontSize: width > 768 ? 15 : 12,
    color: "cyan",
  },
  responsiveIntro: {
    width: "100%",
    bottom: 250,
  },
  responsiveNewsItem: {
    width: "45%",
  },
  responsiveNewsTitle: {
    fontSize: 15,
  },
  responsiveNewsDescription: {
    fontSize: 12,
  },
});
