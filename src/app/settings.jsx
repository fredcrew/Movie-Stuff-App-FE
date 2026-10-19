import { SafeAreaView } from "react-native-safe-area-context";
import { globalStyles } from '../GlobalStyles';
import SettingsPage from "../components/AccountPage/Sections/SettingsSection/SettingsSection";

export default function Settings() {

  return (
    <SafeAreaView
      style={{ backgroundColor: globalStyles.mainBackground, flex: 1 }} 
      edges={["top"]}
    >
      <SettingsPage/>
    </SafeAreaView>
  );
}