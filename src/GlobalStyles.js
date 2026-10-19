import { Dimensions } from "react-native";
const { width } = Dimensions.get("window");

export const globalStyles = {
  sectionColor: "#2f2f35",
  buttonColorOne: "#007BFF",
  buttonColorOneHover: "#0056b3",
  buttonColorTwo: "#5A9BD4",
  buttonColorHover: "#417BB7",
  accentColor: "#FF8C00",
  fontColorOne: "white",
  fontColorTwo: "cornsilk",
  mainBackground: "#1C1C1C",
  backgroundColor: ["#2D2D34", "#3B3B3F"],
  borderRadiusOne: 10,
  borderRadiusTwo: 5,
  // fontOne: "Montserrat_400Regular", // Use the font's name string here
  fontTwo: "sans-serif",
  contentWidth: "93%",
  contentMargin: 30,
  desktopWidth: 700,
  largerTitleHeader: 25,
  largeScreenUpscale: width > 768 ? 1.3 : 1,
};
