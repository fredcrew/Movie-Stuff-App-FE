import { useRouter } from "expo-router";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./MovieCardStyles";

const { width } = Dimensions.get("window");

const MovieCard = ({
  title,
  posterPath,
  id,
  voteAverage,
  imgURL,
  voteCount,
  mediaType,
}) => {
  const router = useRouter();
  const activeBlocks = voteCount === 0 ? 0 : Math.round(voteAverage * 2);

  return (
    <TouchableOpacity
      style={styles.movieDisplay}
      activeOpacity={0.7} // Adds a nice dimming effect when tapped
      onPress={() => {
        router.push({
          pathname: "/movie/[id]",
          params: { id: id, type: mediaType },
        });
      }}
    >
      {/* Container handles the border, rounding, and clipping automatically */}
      <View style={styles.posterContainer}>
        <Image
          source={{ uri: `${imgURL}${posterPath}` }}
          style={styles.posterImage}
          resizeMode="cover"
        />

        {/* Score Bar pinned to the bottom of the container */}
        <View style={styles.scoreBar}>
          {Array.from({ length: 20 }).map((_, index) => {
            const hue = index * (120 / 19);
            const isActive = index < activeBlocks;

            return (
              <View
                key={index}
                style={{
                  flex: 1,
                  height: "100%",
                  borderRadius: 1,
                  backgroundColor: isActive
                    ? `hsl(${hue}, 100%, 50%)`
                    : "rgba(128, 128, 128, 0.3)", // Slightly more visible for empty blocks
                }}
              />
            );
          })}
        </View>
      </View>

      {/* numberOfLines automatically adds the "..." if the text is too long */}
      <Text style={styles.movieTitle} numberOfLines={1}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default MovieCard;
