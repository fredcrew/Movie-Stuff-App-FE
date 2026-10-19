import React, { useState } from "react";
import { View, TouchableOpacity, Text } from "react-native";
import FontAwesome from "react-native-vector-icons/FontAwesome";

function MainRating({ sectionScore, defaultRating }) {
  const [subRating, setSubRating] = useState(defaultRating ?? 0);
  const [hover, setHover] = useState(subRating);

  const ratingLabels = {
    0.5: "Poor",
    1: "Poor",
    1.5: "Fair",
    2: "Fair",
    2.5: "Good",
    3: "Good",
    3.5: "Very Good",
    4: "Very Good",
    4.5: "Amazing",
    5: "Amazing",
  };

  const handlePress = (ratingValue) => {
    setSubRating(ratingValue);
    sectionScore(ratingValue);
  };

  const handleTouchMove = (event, starNumber) => {
    const touchX = event.nativeEvent.locationX;
    const starWidth = 60;
    const hoverValue = touchX > starWidth / 2 ? starNumber : starNumber - 0.5;
    setHover(hoverValue);
  };

  const handleTouchStart = (event, starNumber) => {
    const touchX = event.nativeEvent.locationX;
    const starWidth = 60;
    const ratingValue = touchX > starWidth / 2 ? starNumber : starNumber - 0.5;
    handlePress(ratingValue);
  };

  return (
    <View
      style={{
        marginBottom: 20,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View style={{ flexDirection: "row" }}>
        {[1, 2, 3, 4, 5].map((starNumber) => (
          <TouchableOpacity
            key={starNumber}
            onPressIn={(e) => handleTouchStart(e, starNumber)}
            onPressOut={() => setHover(subRating)}
            onTouchMove={(e) => handleTouchMove(e, starNumber)}
            style={{ position: "relative", marginHorizontal: 2 }}
          >
            {starNumber - 0.5 === hover ? (
              <FontAwesome name="star-half-o" size={60} color="darkcyan" />
            ) : starNumber <= hover ? (
              <FontAwesome name="star" size={60} color="darkcyan" />
            ) : (
              <FontAwesome name="star-o" size={60} color="darkcyan" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View>
        <Text
          style={{
            textAlign: "center",
            color: "white",
            marginTop: 10,
            fontSize: 25,
          }}
        >
          {ratingLabels[subRating]}
        </Text>
      </View>
    </View>
  );
}

export default MainRating;
