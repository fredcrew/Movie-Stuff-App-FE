import { useEffect, useState } from "react";
import {
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import * as SecureStore from "expo-secure-store";
import { backendURL } from "../../constants/backendURL";
import ProfilePicture from "../../functions/ProfilePicture";
import Stars from "../global/stars";
import { styles } from "./PublicReviewsStyles";

import { BlurView } from "expo-blur";
import AntDesign from "react-native-vector-icons/AntDesign";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import Foundation from "react-native-vector-icons/Foundation";

function PublicReviews({ mediaId, title, token }) {
  const [publicReviews, setPublicReviews] = useState([]);
  const [friendReviews, setFriendReviews] = useState([]);
  const [activeReview, setActiveReview] = useState(null);
  const [comment, setComment] = useState("");

  if (!token) return;

  const sendLikes = async (type) => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(`${backendURL}/api/sendComment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({
          UserId: activeReview.UserId,
          content: type,
          mediaId,
          title,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      throw error;
    }
  };

  const sendComment = async (type) => {
    if (comment === "") {
      return;
    }
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(`${backendURL}/api/sendComment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({
          UserId: activeReview.UserId,
          content: comment,
          mediaId,
          title,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      if (response.status === 200) {
        deactivateReview();
      } else {
        alert("Error");
      }

      const result = await response.json();
      return result;
    } catch (error) {
      throw error;
    }
  };

  const activateReview = (review) => {
    setActiveReview(review);
  };

  const deactivateReview = () => {
    setActiveReview(null);
  };

  useEffect(() => {
    const getPublicReviews = async () => {
      try {
        const token = await SecureStore.getItemAsync("token");

        if (!token) return;

        const response = await fetch(
          `${backendURL}/api/getPublicReviews?mediaId=${mediaId}`,
          {
            headers: {
              "Content-Type": "application/json",
              authorization: `${token}`,
            },
          },
        );

        const data = await response.json();

        if (response.status === 200) {
          setPublicReviews(data.publicShareReviews);
          setFriendReviews(data.friendsShareReviews);
        } else {
          setPublicReviews([]);
          setFriendReviews([]);
        }
      } catch (error) {
        throw error;
      }
    };
    getPublicReviews();
  }, [mediaId]);

  return (
    <View style={styles.container}>
      {/* Public Reviews Section */}
      <View style={styles.section}>
        <Text style={styles.header}>Reviews</Text>
        <ScrollView horizontal>
          {publicReviews.length > 0 ? (
            publicReviews.map((review, i) => (
              <TouchableOpacity
                key={i}
                style={styles.review}
                onPress={() => activateReview(review)}
              >
                <View style={styles.topSection}>
                  <View style={styles.profilePicture}>
                    <ProfilePicture
                      fontSize={20}
                      user={review.review}
                      HEIGHT={40}
                    />
                  </View>
                  <Text style={styles.userName}>{review.review.userName}</Text>
                  <View style={styles.rating}>
                    <Stars score={review.review.Rating} size={27} />
                  </View>
                </View>
                <Text style={styles.reviewText}>{review.review.Review}</Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.noReviews}>No Reviews</Text>
          )}
        </ScrollView>
      </View>

      {/* Friend Reviews Section */}
      <View style={styles.section}>
        <Text style={styles.header}>Friend Reviews</Text>
        <ScrollView horizontal>
          {friendReviews.length > 0 ? (
            friendReviews.map((review, i) => (
              <TouchableOpacity
                key={i}
                style={styles.review}
                onPress={() => activateReview(review)}
              >
                <View style={styles.topSection}>
                  <View style={styles.profilePicture}>
                    <ProfilePicture
                      fontSize={20}
                      user={review.review}
                      HEIGHT={40}
                    />
                  </View>
                  <Text style={styles.userName}>{review.review.userName}</Text>
                  <View style={styles.rating}>
                    <Stars score={review.review.Rating} size={27} />
                  </View>
                </View>
                <Text style={styles.reviewText}>{review.review.Review}</Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.noReviews}>No Reviews</Text>
          )}
        </ScrollView>
      </View>

      {activeReview && (
        <Modal transparent={true} visible={true} animationType="fade">
          <View style={styles.overlayContainer}>
            <TouchableOpacity style={styles.overlay} onPress={deactivateReview}>
              <BlurView
                intensity={Platform.OS === "android" ? 130 : 25}
                style={styles.blurView}
                tint="dark"
              >
                <TouchableOpacity
                  activeOpacity={1}
                  style={styles.modalContent}
                  onPress={() => {}}
                >
                  <View style={styles.topSection}>
                    <View style={styles.profilePicture}>
                      <ProfilePicture
                        fontSize={20}
                        user={activeReview.review}
                        HEIGHT={40}
                      />
                    </View>
                    <Text style={styles.userName}>
                      {activeReview.review.userName}
                    </Text>
                    <View style={styles.rating}>
                      <Stars score={activeReview.review.Rating} size={27} />
                    </View>
                  </View>

                  <Text style={styles.reviewText}>
                    {activeReview.review.Review}
                  </Text>

                  <View style={styles.likeSection}>
                    <TouchableOpacity onPress={() => sendLikes("BiSolidLike")}>
                      <Foundation name="like" style={styles.likeIconYellow} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => sendLikes("FcLike")}>
                      <AntDesign name="heart" style={styles.likeIconGreen} />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => sendLikes("BiSolidDislike")}
                    >
                      <Foundation name="dislike" style={styles.likeIconRed} />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => sendLikes("MdQuestionMark")}
                    >
                      <FontAwesome5
                        name="question"
                        style={styles.questionIcon}
                      />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.commentSection}>
                    <Text style={styles.commentTitle}>Add a comment</Text>
                    <View>
                      <TextInput
                        style={styles.commentInput}
                        multiline={true}
                        numberOfLines={4}
                        onChangeText={(text) => setComment(text)}
                        value={comment}
                      />
                      <TouchableOpacity
                        onPress={sendComment}
                        style={styles.submitbutton}
                      >
                        <Text
                          style={{
                            textAlign: "center",
                            color: "grey",
                            fontSize: 17,
                          }}
                        >
                          Submit
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </TouchableOpacity>
              </BlurView>
            </TouchableOpacity>
          </View>
        </Modal>
      )}
    </View>
  );
}

export default PublicReviews;
