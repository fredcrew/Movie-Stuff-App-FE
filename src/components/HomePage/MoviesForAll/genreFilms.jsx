import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { sectionTitleStyles } from "../sectionTitleStyle";
import MovieCard from "./card";
import { styles } from "./moviesForAllStyles";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

function getRandomGenre(genres) {
  const randomIndex = Math.floor(Math.random() * genres.length);
  return genres[randomIndex];
}

const genreTitles = {
  28: "High-Octane Action",
  12: "Epic Adventures",
  16: "Animated Wonders",
  35: "Laugh Out Loud Comedies",
  80: "Intriguing Crimes",
  99: "Fascinating Documentaries",
  18: "Emotional Dramas",
  10751: "Family-Friendly Fun",
  14: "Magical Fantasies",
  36: "Historical Epics",
  27: "Terrifying Horror",
  10402: "Musical Masterpieces",
  9648: "Mind-Bending Mysteries",
  10749: "Romantic Escapes",
  878: "Futuristic Sci-Fi",
  10770: "Made-for-TV Movies",
  53: "Edge-of-Your-Seat Thrillers",
  10752: "War Dramas",
  37: "Wild Westerns",
};

function GenreMovies() {
  const [moviesData, setMoviesData] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRandomGenreAndMovies() {
      try {
        const genreResponse = await fetch(
          `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}&language=en-US`,
        );
        const genreData = await genreResponse.json();

        if (genreData.genres && genreData.genres.length > 0) {
          const randomGenre = getRandomGenre(genreData.genres);
          setSelectedGenre(randomGenre);

          const movieResponse = await fetch(
            `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${randomGenre.id}`,
          );
          const movieData = await movieResponse.json();
          // Optional: You could add .slice(0, 10) here if you don't want the list to be 20 movies long
          setMoviesData(movieData.results);
        }
      } catch (error) {
        console.error("Failed to fetch genre movies:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchRandomGenreAndMovies();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="teal" />;
  }

  if (!selectedGenre) return null;

  const getCustomTitle = (genreId) => genreTitles[genreId] || "Unknown Genre";

  return (
    <View style={styles.container}>
      <Text style={sectionTitleStyles.sectionTitle}>
        {getCustomTitle(selectedGenre.id)}
      </Text>

      <View style={styles.movieMain}>
        {moviesData.map((movieData) => (
          <MovieCard key={movieData.id} movieData={movieData} />
        ))}
      </View>
    </View>
  );
}

export default GenreMovies;
