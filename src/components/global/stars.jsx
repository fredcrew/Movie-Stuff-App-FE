import { useState } from "react";
import { StyleSheet, View } from "react-native";
import FontAwesome from "react-native-vector-icons/FontAwesome";

function Stars({ score, size }) {
  const [rating, setRating] = useState(score !== null ? score : null);

  return (
    <View style={[styles.starsAll, { gap: 0 }]}>
      {[...Array(5)].map((_, i) => {
        const ratingValue = i + 1;
        return (
          <View key={i} style={styles.starContainer}>
            {ratingValue - 0.5 === rating ? (
              <FontAwesome
                name="star-half-o"
                size={25}
                style={[styles.star, { fontSize: size || 25 }]}
              />
            ) : ratingValue <= rating ? (
              <FontAwesome
                name="star"
                size={25}
                style={[styles.star, { fontSize: size || 25 }]}
              />
            ) : (
              <FontAwesome
                name="star-o"
                size={25}
                style={[styles.star, { fontSize: size || 25 }]}
              />
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  starsAll: {
    flexDirection: "row",
    width: 140,
  },
  starContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  star: {
    color: "green",
  },
});

export default Stars;
