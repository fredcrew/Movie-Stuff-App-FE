import React, { useState, useRef, useEffect } from "react";
import { View, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import FontAwesome from "react-native-vector-icons/FontAwesome";

function StarRating({ sectionScore, defaultRating }) {
  const [subRating, setSubRating] = useState(defaultRating ?? 0);
  const [subHover, setSubHover] = useState(defaultRating ?? 0);
  const containerRef = useRef(null);

  useEffect(() => {
    setSubHover(subRating);
  }, [subRating]);

  const handlePress = (ratingValue) => {
    setSubRating(ratingValue);
    sectionScore(ratingValue);
  };

  const handleTouchStart = (event) => {
    const touchX = event.nativeEvent.locationX;
    const ratingValue = getStarIndex(touchX);
    setSubRating(ratingValue);
    sectionScore(ratingValue);
  };

  const handleTouchMove = (event) => {
    const touchX = event.nativeEvent.locationX;
    const ratingValue = getStarIndex(touchX);
    setSubHover(ratingValue);
  };

  const getStarIndex = (touchX) => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth;
      const starWidth = containerWidth / 5;
      const index = Math.ceil(touchX / starWidth) - 1;
      return Math.max(1, Math.min(5, index + 1));
    }
    return 0;
  };

  return (
    <View
      style={styles.container}
      ref={containerRef}
      onLayout={(event) => {
        const { width } = event.nativeEvent.layout;
        containerRef.current = { offsetWidth: width };
      }}
    >
      {[...Array(5)].map((_, i) => {
        const ratingValue = i + 1;
        return (
          <TouchableOpacity
            key={i}
            onPress={() => handlePress(ratingValue)}
            onPressIn={(e) => handleTouchStart(e)}
            onPressOut={() => setSubHover(subRating)}
            onTouchMove={(e) => handleTouchMove(e)}
            style={styles.star}
          >
            {ratingValue > subHover ? (
              <FontAwesome name="star-o" size={33} color="green" />
            ) : (
              <FontAwesome name="star" size={33} color="green" />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  star: {
    marginHorizontal: 1,
  },
});

export default StarRating;
