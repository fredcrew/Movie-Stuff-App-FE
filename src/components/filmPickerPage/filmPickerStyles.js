import { StyleSheet, Dimensions } from "react-native";
import {globalStyles} from '../../GlobalStyles'
const {width} = Dimensions.get('window')
const newWidth = width > 768 ? globalStyles.desktopWidth - 65 : width


export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    width: '100%',
    maxWidth: globalStyles.desktopWidth,
    marginHorizontal: 'auto',
    maxHeight: width > 768 ? 400 : 'none'
  },
  headerTitle: {
    fontSize: 24 * globalStyles.largeScreenUpscale,
    marginBottom: 20,
    color: "#ffffff",
  },
  allButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },
  button: {
    padding: 10 * globalStyles.largeScreenUpscale,
    borderRadius: 5,
    backgroundColor: "#007bff",
  },
  buttonText: {
    color: "#ffffff",
  },
  buttonSelected: {
    backgroundColor: "#28a745",
  },
  bottomButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    width: "100%",
  },
  recommendation: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  recommendationImage: {
    width: 100 * globalStyles.largeScreenUpscale,
    height: 150 * globalStyles.largeScreenUpscale,
    borderRadius: 10,
  },
  recommendationText: {
    marginLeft: 10,
    flex: 1,
  },
  recommendationTitle: {
    fontSize: 18 * globalStyles.largeScreenUpscale,
    color: "#ffffff",
    marginBottom: 5,
  },
  recommendationRating: {
    fontSize: 16 * globalStyles.largeScreenUpscale,
    color: "#ffffff",
  },
  recommendationOverview: {
    fontSize: 14 * globalStyles.largeScreenUpscale,
    color: "#ffffff",
  },
  navigationButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
});
