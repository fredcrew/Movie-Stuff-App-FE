import { LinearGradient } from "expo-linear-gradient";
import { Platform, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchPageMain from "../../components/SearchPage/SearchPage";
import { globalStyles } from "../../GlobalStyles";

const Search = () => {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <LinearGradient
        colors={["#141E30", "#243B55", globalStyles.mainBackground]}
        style={StyleSheet.absoluteFill}
      />
      <SearchPageMain />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgb(20, 40, 40)",
    flex: 1,
    marginTop: Platform.OS === "android" ? -15 : 0,
  },
});

export default Search;
