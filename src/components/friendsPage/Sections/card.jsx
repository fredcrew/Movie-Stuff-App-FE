import { LinearGradient } from "expo-linear-gradient";
import { Image, Text, TouchableOpacity, View } from "react-native";
import ProfilePicture from "../../../functions/ProfilePicture";
import Stars from "../../global/stars";
import { styles } from "./allReviewsStyles";

const imageURL = "https://image.tmdb.org/t/p/w500";

const formatDate = (isoDate) => {
  const date = new Date(isoDate);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${month}/${day}`;
};

const Card = ({ card, setActiveSectionIndex, setActiveFriend }) => (
  // Removed the wrapper, directly returning the TouchableOpacity
  <TouchableOpacity
    style={styles.cardContainer}
    activeOpacity={0.9}
    onPress={() => {
      setActiveSectionIndex(2);
      setActiveFriend(card.userName);
    }}
  >
    <Image
      style={styles.poster}
      source={{
        uri: imageURL + card.posterPath,
      }}
      resizeMode="cover"
    />

    <LinearGradient
      colors={["transparent", "rgba(0, 0, 0, 0.8)", "rgba(0, 0, 0, 1)"]}
      style={styles.gradient}
    />

    <View style={styles.details}>
      <Text style={styles.title} numberOfLines={2}>
        {card.title}
      </Text>

      <View style={styles.topBar}>
        <View style={styles.profileContainer}>
          <ProfilePicture
            user={card}
            fontSize={16}
            style={styles.profilePicture}
            HEIGHT={32}
          />
          <Text style={styles.reviewHeader} numberOfLines={1}>
            {card.userName}
          </Text>
        </View>
        <Text style={styles.reviewDate}>{formatDate(card.updatedAt)}</Text>
      </View>

      <View style={styles.scoreContainer}>
        <Stars score={card.rating} size={20} />
      </View>

      <Text style={styles.reviewText} numberOfLines={3}>
        {card.review || "No Review"}
      </Text>
    </View>
  </TouchableOpacity>
);

export default Card;
