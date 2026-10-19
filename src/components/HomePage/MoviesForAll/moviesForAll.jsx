import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { sectionTitleStyles } from "../sectionTitleStyle";
import MovieCard from "./card";
import { styles } from "./moviesForAllStyles";
import MovieLists from "./moviesLists";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

function getRandomList(lists) {
  const keys = Object.keys(lists);
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  return lists[randomKey];
}

function MoviesForAllMain() {
  const [moviesData, setMoviesData] = useState([]);
  const [selectedList, setSelectedList] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const list = getRandomList(MovieLists);
    setSelectedList(list);

    async function fetchMoviesData() {
      try {
        // Fetch all movies at the exact same time
        const fetchPromises = Object.values(list.movies).map((movie) =>
          fetch(
            `https://api.themoviedb.org/3/movie/${movie.ID}?api_key=${apiKey}`,
          ).then((res) => {
            if (!res.ok) throw new Error("Network response was not ok");
            return res.json();
          }),
        );

        const newData = await Promise.all(fetchPromises);
        setMoviesData(newData);
      } catch (error) {
        console.error("Failed to fetch list movies:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMoviesData();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="teal" />;
  }

  if (!selectedList) return null;

  return (
    <View style={styles.container}>
      <Text style={sectionTitleStyles.sectionTitle}>{selectedList.theme}</Text>

      <View style={styles.movieMain}>
        {moviesData.map((movieData) => (
          <MovieCard movieData={movieData} key={movieData.id} />
        ))}
      </View>
    </View>
  );
}

export default MoviesForAllMain;
