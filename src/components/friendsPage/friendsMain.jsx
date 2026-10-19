import { LinearGradient } from "expo-linear-gradient";
import { useFocusEffect } from "expo-router/react-navigation";
import React, { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { backendURL } from "../../constants/backendURL";
import useGetFriendData from "../../functions/getFriendData";
import Profile from "../AccountPage/Sections/Profile/Profile";
import TopBar from "../AccountPage/Sections/Profile/topBar";
import MyRatedSection from "../AccountPage/Sections/RatingSection/MyRatedSection";
import { styles } from "./friendsMainStyles";
import AllReviews from "./Sections/allReviews";
import MessagingList from "./Sections/messagingList";
import TopBarFriends from "./topBarFriends";

function FriendsMain({ token }) {
  const sections = ["AllReviews", "Profile", "Reviewed", "Message"];
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);

  const [results, setResults] = useState([]);
  const [successfulAdd, setSuccessfulAdd] = useState([]);

  const [myFriends, setMyFriends] = useState([]);
  const [activeFriend, setActiveFriend] = useState(null);
  const [isMessagingShowing, setIsMessagingShowing] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    Dimensions.get("window").width,
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(Dimensions.get("window").width);
    const subscription = Dimensions.addEventListener("change", handleResize);
    return () => subscription?.remove();
  }, []);

  useEffect(() => {
    if (activeSectionIndex === 3) {
      setIsMessagingShowing(true);
    } else {
      setIsMessagingShowing(false);
    }
  }, [activeSectionIndex]);

  const changeSection = () => {
    setActiveSectionIndex(2);
  };

  const buttonText =
    activeSectionIndex === 0
      ? "All"
      : activeSectionIndex === 1
        ? "Profile"
        : activeSectionIndex === 2
          ? "Reviews"
          : "Message";

  const handleButtonClick = useCallback(() => {
    setActiveSectionIndex((prev) => (prev + 1) % sections.length);
  }, [sections.length]);

  const handleClick = async (username) => {
    if (!token) return;

    try {
      const response = await fetch(
        `${backendURL}/api/addFriendName?friendName=${username.UserName}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        },
      );

      if (response.status === 201) {
        setSuccessfulAdd((prevState) => [...prevState, username.UserName]);
        Alert.alert(
          "Successfully added. Friend will need to accept request in the settings section located in your profile",
        );
      } else {
        Alert.alert("Error Occured. Please try again");
      }
    } catch (error) {
      Alert.alert("Error Occured. Please try again");
      throw error;
    }
  };

  const handleSubmit = (text) => {
    getFriendName(text);
  };

  const getFriendName = async (searchValue) => {
    const response = await fetch(
      `${backendURL}/api/getFriendName?searchValue=${searchValue}`,
      {
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
      },
    );

    const data = await response.json();

    if (response.status === 200) {
      setResults(data.users);
    } else {
      setResults([]);
    }
  };

  const getMyFriends = useCallback(async () => {
    try {
      const response = await fetch(`${backendURL}/api/getMyFriends`, {
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
      });
      const data = await response.json();
      if (response.status === 200) {
        const acceptedFriends = data.MyFriends.filter(
          (friend) => friend.AcceptedRequest,
        );
        setMyFriends(acceptedFriends);

        if (acceptedFriends.length > 0 && !activeFriend) {
          setActiveFriend(acceptedFriends[0].friendUserName);
        }
      }
    } catch (error) {
      throw error;
    }
  }, [activeFriend, token]);

  useEffect(() => {
    getMyFriends();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      getMyFriends();
    }, [getMyFriends]),
  );

  const handleFriendClick = useCallback((friend) => {
    setActiveFriend(friend.friendUserName);
  }, []);

  const [friendData, setFriendData] = useState(null);
  const [recentReviews, setRecentReviews] = useState([]);
  const [fiveStarFilms, setFiveStarFilms] = useState([]);

  const getFriendData = useGetFriendData(
    activeFriend,
    setFriendData,
    setRecentReviews,
    setFiveStarFilms,
  );

  useEffect(() => {
    if (activeFriend) {
      if (!token) return;
      getFriendData(activeFriend);
    }
  }, [activeFriend, getFriendData]);

  if (!token) {
    return (
      <>
        <View style={styles.newConversationView}>
          <LinearGradient
            colors={["rgba(255,255,255,0.05)", "rgba(255,255,255,0.02)"]}
            style={styles.gradientBackground}
          >
            <Text style={styles.newConversationText}>
              Log-in or Sign-up to access the friends section. Head to profile
              page to login.
            </Text>
          </LinearGradient>
        </View>
      </>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Removed the brittle hardcoded height wrapper and replaced it with a clean container */}
      <View style={styles.headerWrapper}>
        <TopBarFriends
          buttonText={buttonText}
          handleButtonClick={handleButtonClick}
          handleSubmit={handleSubmit}
          handleClick={handleClick}
          myFriends={myFriends}
          results={results}
          successfulAdd={successfulAdd}
        />

        {activeSectionIndex !== 0 && activeSectionIndex !== 3 && (
          <View style={styles.friendScrollWrapper}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false} // Hides the ugly scrollbar
              contentContainerStyle={styles.friendNames}
            >
              {myFriends.length > 0 ? (
                myFriends.map((friend, index) => {
                  const isActive = friend.friendUserName === activeFriend;
                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleFriendClick(friend)}
                      activeOpacity={0.7}
                      style={[
                        styles.friendName,
                        isActive
                          ? styles.friendNameActive
                          : styles.friendNameInactive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.friendNameText,
                          isActive
                            ? styles.friendNameTextActive
                            : styles.friendNameTextInactive,
                        ]}
                      >
                        {friend.friendUserName}
                      </Text>
                    </TouchableOpacity>
                  );
                })
              ) : (
                <Text style={{ color: "lightgrey", marginLeft: 15 }}>
                  No Friends
                </Text>
              )}
            </ScrollView>
          </View>
        )}
      </View>

      <View
        style={[
          styles.bottomSections,
          {
            opacity: isMessagingShowing ? (windowWidth < 900 ? 0 : 1) : 1,
          },
        ]}
      >
        {sections.map((section, index) => {
          if (index !== activeSectionIndex) return null;

          return (
            <View
              key={index}
              style={{
                flex: 1,
                width: "100%",
              }}
            >
              {section === "AllReviews" && (
                <AllReviews
                  friends={myFriends}
                  setActiveSectionIndex={setActiveSectionIndex}
                  setActiveFriend={setActiveFriend}
                />
              )}
              {section === "Profile" && (
                <>
                  <ScrollView showsVerticalScrollIndicator={false}>
                    <TopBar personData={friendData} />
                    <View style={{ marginBottom: 100 }}>
                      <Profile
                        loading={null}
                        friendData={friendData}
                        isCurrentUser={false}
                        smallScreen={windowWidth < 900}
                        changeSection={changeSection}
                      />
                    </View>
                  </ScrollView>
                </>
              )}

              {section === "Reviewed" && (
                <>
                  <MyRatedSection user={activeFriend} />
                </>
              )}
            </View>
          );
        })}
      </View>

      <View>
        {isMessagingShowing && (
          <MessagingList myFriends={myFriends} refreshFriends={getMyFriends} />
        )}
      </View>
    </SafeAreaView>
  );
}

export default FriendsMain;
