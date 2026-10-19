import { StyleSheet } from "react-native";
import {globalStyles} from '../../GlobalStyles'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    width: '100%',
    maxWidth: globalStyles.desktopWidth,
    marginHorizontal: 'auto'
  },
  introductionOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    color: "black",
    padding: 20 * globalStyles.largeScreenUpscale,
  },
  introductionText: {
    color: "cyan",
    marginBottom: 20,
    fontSize: 20 * globalStyles.largeScreenUpscale,
    textAlign: "center",
  },
  adjustSettings: {
    marginTop: 20,
    color: "white",
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    alignItems: "center",
  },
  settingsText: {
    fontSize: 17 * globalStyles.largeScreenUpscale,
    fontFamily: "sans-serif",
    color: "white",
  },
  quiz: {
    padding: 20 * globalStyles.largeScreenUpscale,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  quizTitle: {
    color: "white",
    fontSize: 24 * globalStyles.largeScreenUpscale,
  },
  questionAnswer: {
    alignItems: "center",
    width: "100%",
    justifyContent: "center",
  },
  question: {
    color: "white",
    fontSize: 18 * globalStyles.largeScreenUpscale,
    textAlign: "center",
    marginBottom: 20,
  },
  optionsContainer: {
    marginBottom: 20,
    alignItems: "center",
  },
  option: {
    backgroundColor: "#ccc",
    padding: 10,
    marginVertical: 5,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
  selectedOption: {
    backgroundColor: "bisque",
  },
  completeMain: {
    alignItems: "center",
    backgroundColor: "cadetblue",
    padding: 20,
    borderRadius: 10,
    width: "80%",
    marginVertical: 20,
  },
  completeText: {
    color: "cyan",
    fontSize: 18 * globalStyles.largeScreenUpscale,
    marginVertical: 10,
  },
  answerSectionMain: {
    position: "absolute",
    top: "20%",
    width: "80%",
    backgroundColor: "cadetblue",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  answerHeading: {
    fontSize: 24 * globalStyles.largeScreenUpscale,
    color: "darkmagenta",
    marginBottom: 10,
    textAlign: "center",
  },
  answerScore: {
    fontSize: 18 * globalStyles.largeScreenUpscale,
    color: "darkmagenta",
    marginBottom: 20,
  },
  currentScoreTitle: {
    fontSize: 20 * globalStyles.largeScreenUpscale,
    color: "white",
    marginTop: 20,
  },
});
