import React, { useEffect, useState } from "react";
import { View, Text, Button, TouchableOpacity, Alert } from "react-native";
import { useApi } from "../../../../Functions/APIContext";
import styles from "./AccountSectionStyles";
import * as SecureStore from "expo-secure-store";
import { backendURL } from "../../../../BackendURL";

function MyAccountSection() {
  const [myFriends, setMyFriends] = useState([]);
  const [requestedList, setRequestedList] = useState([]);
  const [removedFriend, setRemovedFriend] = useState("Remove");
  const [followers, setFollowers] = useState([]);
  const [blockedTitle, setBlockedTitle] = useState("Block");

  const { user } = useApi();

  const getFriendRequestList = async () => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(`${backendURL}/api/getFriendRequestList`, {
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 200) {
        setRequestedList(data.friends);
        setFollowers(data.myFollowers);
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    getFriendRequestList();
  }, []);

  const acceptRequest = async (friendUserName) => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(`${backendURL}/api/acceptRequest`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({ friendUserName }),
      });

      if (response.status === 200) {
        getFriendRequestList();
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    const getMyFriends = async () => {
      try {
        const token = await SecureStore.getItemAsync("token");

        const response = await fetch(`${backendURL}/api/getMyFriends`, {
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        });

        const data = await response.json();

        if (response.status === 200) {
          setMyFriends(data.MyFriends);
        }
      } catch (error) {
        throw error;
      }
    };

    getMyFriends();
  }, []);

  const removeFriend = async (friendUserName) => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(
        `${backendURL}/api/removeFriend?friendUserName=${friendUserName}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        }
      );

      if (response.status === 200) {
        setRemovedFriend(friendUserName);
      }
    } catch (error) {
      throw error;
    }
  };

  const confirmBlock = (friend) => {
    Alert.alert(
      "Confirm Block",
      `Are you sure you want to block ${friend}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "OK", onPress: () => blockFriend(friend) },
      ],
      { cancelable: true }
    );
  };

  const blockFriend = async (friendUserName) => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(
        `${backendURL}/api/blockFriend?friendUserName=${friendUserName}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        }
      );
      if (response.status === 200) {
        setBlockedTitle(friendUserName);
      }
    } catch (error) {
      throw error;
    }
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Manage Friends</Text>
        <View style={{ gap: 20 }}>
          <View style={styles.section}>
            <Text style={styles.subTitle}>Friend Requests</Text>
            {Array.isArray(requestedList) && requestedList.length > 0 ? (
              requestedList.map((friend) => (
                <View style={styles.friendDetails} key={friend.userName}>
                  <Text style={styles.friendName}>{friend.userName}</Text>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => acceptRequest(friend.userName)}
                  >
                    <Text style={styles.buttonText}>Accept</Text>
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <Text style={styles.noTitle}>No new requests</Text>
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.subTitle}>My Friends</Text>
            {Array.isArray(myFriends) && myFriends.length > 0 ? (
              myFriends.map((friend) => (
                <View style={styles.friendDetails} key={friend.friendUserName}>
                  <Text style={styles.friendName}>{friend.friendUserName}</Text>
                  <Text style={styles.acceptedRequestText}>
                    {friend.AcceptedRequest ? "" : "(Requested)"}
                  </Text>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => removeFriend(friend.friendUserName)}
                  >
                    <Text style={styles.buttonText}>
                      {removedFriend === friend.friendUserName
                        ? "Removed"
                        : "Remove"}
                    </Text>
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <Text style={styles.noTitle}>
                No Friends, go to the Friends tab to add Friends
              </Text>
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.subTitle}>Friends With Me</Text>
            {Array.isArray(followers) && followers.length > 0 ? (
              followers.map((friend) => (
                <View style={styles.friendDetails} key={friend}>
                  <Text style={styles.friendName}>{friend}</Text>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => confirmBlock(friend)}
                  >
                    <Text style={styles.buttonText}>
                      {blockedTitle === friend ? "Blocked" : "Block"}
                    </Text>
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <Text style={styles.noTitle}>No Followers</Text>
            )}
          </View>
        </View>
      </View>

      <View>
        <Text style={styles.title}>My Details</Text>
        {user ? (
          <View style={styles.myDetailsSection}>
            <Text style={styles.myDetailsText}>
              Email: <Text style={styles.myDetail}>{user.email}</Text>
            </Text>
            <Text style={styles.myDetailsText}>
              Username: <Text style={styles.myDetail}>{user.userName}</Text>
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

export default MyAccountSection;
