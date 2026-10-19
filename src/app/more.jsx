import { useLocalSearchParams } from "expo-router"; // 🚀 1. Import the hook
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MorePageMain from '../components/MorePage/MorePage';
import { globalStyles } from "../GlobalStyles";

export default function More() {
  // 🚀 2. Grab the variables directly from the router hook!
  const { mediaId, mediaType, type } = useLocalSearchParams();

  return (
    <SafeAreaView
      style={{ backgroundColor: globalStyles.mainBackground, flex: 1 }} // Added flex: 1 so it fills the screen!
      edges={["top"]}
    >
      <ScrollView>
        <MorePageMain mediaId={mediaId} mediaType={mediaType} type={type} />
      </ScrollView>
    </SafeAreaView>
  );
}