import { StyleSheet, Dimensions } from "react-native";
const { width, height } = Dimensions.get("window");
import {globalStyles} from '../../GlobalStyles'

const newWidth = width > 768 ? globalStyles.desktopWidth : width;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    width: '100%',
    maxWidth: globalStyles.desktopWidth + 100,
    margin: 'auto'
  },
  title: {
    fontSize: 22 * globalStyles.largeScreenUpscale,
    color: "cyan",
    textAlign: "left",
    marginLeft: 10,
  },
  subtitle: {
    fontSize: 23 * globalStyles.largeScreenUpscale,
    color: "cyan",
    marginBottom: 10,
    marginTop: 50,
    textAlign: "left",
    width: "100%",
    marginLeft: width > 768 ? 25 : 10,
  },
  results: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
  },
  imageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
  },
  result: {
    marginBottom: 20,
  },
  image: {
    width: 110 * globalStyles.largeScreenUpscale,
    aspectRatio: 2 / 3,
    borderRadius: 10,
  },
  video: {
    width: (newWidth * 0.9) * globalStyles.largeScreenUpscale,
    height: (height * 0.29) * globalStyles.largeScreenUpscale,
    borderRadius: 10,
    marginTop: 20,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  imageInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: width,
  },
  chosenImage: {
    width: width * 0.8,
    height: height * 0.57,
    borderRadius: 10,
    marginHorizontal: "auto",
  },
});
