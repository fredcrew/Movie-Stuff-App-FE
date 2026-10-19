import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { backendURL } from "../../../constants/backendURL";
import { styles } from "./allReviewsStyles";

import * as SecureStore from "expo-secure-store";
import Swiper from "react-native-deck-swiper";
import Card from "./card";

function AllReviews({ friends, setActiveSectionIndex, setActiveFriend }) {
  const [friendReviews, setFriendReviews] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const getFriendsReviews = useCallback(async () => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(`${backendURL}/api/getFriendReviews`, {
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
      });
      const data = await response.json();

      setFriendReviews(data.reviews);
    } catch (error) {
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getFriendsReviews();
  }, [friends, getFriendsReviews]);

  if (loading) {
    return (
      <View style={styles.profile}>
        <ActivityIndicator size="large" color="#00ff00" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {friendReviews && friendReviews.length > 0 ? (
        <Swiper
          cards={friendReviews}
          cardIndex={currentIndex}
          renderCard={(card) => (
            <Card
              card={card}
              setActiveSectionIndex={setActiveSectionIndex}
              setActiveFriend={setActiveFriend}
            />
          )}
          onSwiped={() => setCurrentIndex(currentIndex + 1)}
          stackSize={4}
          stackScale={12}
          stackSeparation={-88}
          disableTopSwipe
          animateOverlayLabelsOpacity
          animateCardOpacity
          infinite
          backgroundColor="transparent"
        />
      ) : (
        <Text style={{ color: "white" }}>No Reviews</Text>
      )}
    </View>
  );
}

export default AllReviews;
