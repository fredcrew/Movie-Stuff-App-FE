import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import useGetFriendData from "../../functions/getFriendData";
import TopBar from '../AccountPage/Sections/Profile/topBar';
import { useApi } from "../global/context";
import styles from "./AccountPageMainStyles";
import Profile from "./Sections/Profile/Profile";
import MyRatedSection from "./Sections/RatingSection/MyRatedSection";

const { width } = Dimensions.get("window");

function AccountPageMain({ token }) {
  const [activeSection, setActiveSection] = useState("profile");
  const [friendData, setFriendData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSmallScreen, setIsSmallScreen] = useState(width < 900);

  const { user } = useApi();

  const changeSection = () => {
    setActiveSection("ratings");
  };

  const handleBackProfile = () => {
    setActiveSection("profile");
  };

  const getFriendData = useGetFriendData(
    user?.userName,
    setFriendData,
    setLoading,
  );

  useEffect(() => {
    if (user && user.userName) {
      getFriendData(user.userName);
    }
  }, [user, getFriendData, token]);

  if (!token) {
    return (
      <>
        <View style={styles.newConversationView}>
          <LinearGradient
            colors={["rgba(255,255,255,0.05)", "rgba(255,255,255,0.02)"]}
            style={styles.gradientBackground}
          >
            <Text style={styles.newConversationText}>
              Log-in or Sign-up to access the account section. Refresh app to
              log-in.
            </Text>
          </LinearGradient>
          <TouchableOpacity style={styles.loginPageButton}>
            <Text style={styles.loginPageText}>Login</Text>
          </TouchableOpacity>
        </View>
      </>
    );
  }

  const components = {
    profile: (
      <>
        {user && (
          <Profile
            loading={loading}
            friendData={friendData}
            smallScreen={isSmallScreen}
            changeSection={changeSection}
          />
        )}
      </>
    ),
    ratings: (
      <MyRatedSection user={user ? user.userName : user} onBack={handleBackProfile}/>
    ),
  };

const validSections = new Set(["ratings", "profile"]);
const isValidSection = validSections.has(activeSection);

  return (
    <>
      {!loading ? (
        <View style={styles.container}>
          {/* Only render TopBar if we are NOT on the ratings section */}
          {activeSection !== "ratings" && (
            <TopBar personData={friendData} />
          )}

          {isValidSection && <>{components[activeSection]}</>}
        </View>
      ) : (
        <View style={{ marginTop: "50%" }}>
          <ActivityIndicator size="large" color="#007bff" />
        </View>
      )}
    </>
  );
}

export default AccountPageMain;
