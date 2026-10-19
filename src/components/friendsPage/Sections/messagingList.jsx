import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import { useNavigation } from "expo-router/react-navigation";
import * as SecureStore from "expo-secure-store";
import { useState } from "react";
import {
  Alert,
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { backendURL } from "../../../constants/backendURL";
import formatCreatedAt from "../../../functions/messagingDateFormat";
import ProfilePicture from "../../../functions/ProfilePicture";
import { globalStyles } from "../../../GlobalStyles";
import styles from "./messagingListStyles";

const screenWidth = Dimensions.get("window").width;

function MessagingList({ myFriends, refreshFriends }) {
  const [chosenIndex, setChosenIndex] = useState(null);
  if (!myFriends || myFriends.length === 0) return null;

  const mutualFriends = myFriends.filter((friend) => friend.isMutualFriend);

  const sortedFriends = [...mutualFriends].sort(
    (a, b) =>
      new Date(b.lastConversationDate) - new Date(a.lastConversationDate),
  );

  const navigation = useNavigation();

  const deleteConversation = (userName) => {
    Alert.alert(
      "Delete Conversation",
      "Are you sure you want to delete this conversation, this cannot be undone?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "OK", onPress: () => actuallyDeleteConversation(userName) },
      ],
      { cancelable: false },
    );
  };

  const actuallyDeleteConversation = async (userName) => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(`${backendURL}/api/deleteConversation`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({ userName }),
      });

      if (response.status === 200) {
        Alert.alert(
          "Conversation Deleted",
          "The conversation has been deleted.",
          [{ text: "Continue" }],
          { cancelable: false },
        );
        refreshFriends();
      } else {
        Alert.alert(
          "Error Occurred",
          "Please try again later.",
          [{ text: "Cancel", style: "cancel" }],
          { cancelable: false },
        );
      }
    } catch (error) {
      Alert.alert(
        "Unexpected Error",
        "Something went wrong. Please try again later.",
        [{ text: "OK" }],
        { cancelable: false },
      );
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        <View style={styles.friendsList}>
          <View
            style={{
              height: 1,
              backgroundColor: "grey",
              width: "80%",
              position: "relative",
              left: 80,
              opacity: 0.3,
            }}
          />

          {sortedFriends.map((friend, index) => (
            <TouchableOpacity
              key={index}
              onLongPress={() => {
                setChosenIndex(index);
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
              }}
              delayLongPress={200}
              onPress={() => {
                setChosenIndex(null);
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                navigation.navigate("Messages", {
                  activeFriend: friend,
                  friendName: friend.firstName + " " + friend.lastName,
                });
              }}
            >
              <View
                style={[
                  styles.friend,
                  {
                    opacity:
                      chosenIndex !== null && index !== chosenIndex ? 0.5 : 1,
                    transform:
                      chosenIndex !== null && index !== chosenIndex
                        ? [{ scale: 0.95 }]
                        : [
                            { translateX: screenWidth > 600 ? 30 : 12 },
                            { scale: 1.07 },
                          ],
                    zIndex: chosenIndex === index ? 20 : 0,
                  },
                ]}
              >
                <ProfilePicture
                  user={friend}
                  fontSize={26 * globalStyles.largeScreenUpscale}
                  HEIGHT={55 * globalStyles.largeScreenUpscale}
                />
                <View style={styles.rhs}>
                  <View style={styles.rhsTop}>
                    <Text style={styles.friendName}>{friend.firstName}</Text>
                    <Text style={styles.convDate}>
                      {friend.lastConversationDate
                        ? formatCreatedAt(friend.lastConversationDate)
                        : ""}
                    </Text>
                  </View>
                  <View style={styles.lastConversation}>
                    <Text style={styles.lastConversationSender}>
                      {friend.lastConversation && friend.lastConversationSender}
                    </Text>
                    <Text
                      style={[
                        styles.lastConversationText,
                        { marginLeft: !friend.lastConversation && -5 },
                      ]}
                    >
                      {friend.lastConversation || "Start a new conversation"}
                    </Text>
                  </View>
                </View>
              </View>

              <View
                style={{
                  height: 1,
                  backgroundColor: "grey",
                  width: "80%",
                  position: "relative",
                  left: screenWidth > 600 ? 80 : 60,
                  opacity: 0.3,
                }}
              />
              {index === chosenIndex && (
                <BlurView
                  intensity={50}
                  tint="dark"
                  style={styles.popupContainer}
                  pointerEvents="auto"
                >
                  <TouchableOpacity
                    style={styles.popupButton}
                    onPress={() => {
                      deleteConversation(friend.friendUserName);
                      setChosenIndex(null);
                    }}
                  >
                    <Text style={styles.popupText}>Delete Conversation</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.popupButton}
                    onPress={() => {
                      setChosenIndex(null);
                    }}
                  >
                    <Text style={styles.popupText}>Cancel</Text>
                  </TouchableOpacity>
                </BlurView>
              )}
            </TouchableOpacity>
          ))}
          <Text
            style={{
              textAlign: "center",
              color: "white",
              opacity: 0.7,
              marginTop: 5,
            }}
          >
            Become mutual friends to message
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

export default MessagingList;
