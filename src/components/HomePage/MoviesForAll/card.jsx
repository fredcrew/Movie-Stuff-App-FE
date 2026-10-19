import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./moviesForAllStyles";

function MovieCard({ movieData }) {
  const router = useRouter();

  // Helper to get the correct rating
  const rating =
    movieData.vote_count === 0
      ? "N/A"
      : `${Math.round(movieData.vote_average * 10)}%`;

  // Fallback to poster_path if backdrop_path isn't available
  const imagePath = movieData.backdrop_path || movieData.poster_path;

  return (
    <TouchableOpacity
      style={styles.singularMovieMain}
      activeOpacity={0.7}
      onPress={() =>
          router.push({
          pathname: "/movie/[id]",
          params: { id: movieData.id, type: 'movie' },
        })
      }
    >
      <Image
        source={{
          uri: `https://image.tmdb.org/t/p/w300${imagePath}`,
        }}
        style={styles.imageBackground}
        resizeMode="cover"
      />

      <View style={styles.overlay}>
        <Text style={styles.movieTitle} numberOfLines={2}>
          {movieData.title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default MovieCard;
