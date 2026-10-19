import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BlurView } from "expo-blur";
import { useNavigation } from "expo-router/react-navigation";
import styles from "./TopSectionStyle";

const api_key = process.env.EXPO_PUBLIC_API_KEY;
const img_url = "https://image.tmdb.org/t/p/w500";

const genreNames = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
  10759: "Action & Adventure",
  10762: "Kids",
  10763: "News",
  10764: "Reality",
  10765: "Sci-Fi & Fantasy",
  10766: "Soap",
  10767: "Talk",
  10768: "War & Politics",
};

function Genres({ genres, mediaType }) {
  const [genre, setGenre] = useState(null);
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const getFilm = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/${mediaType}?with_genres=${id}&api_key=${apiKey}`
      );
      const data = await response.json();
      setFilms(data.results);
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const activateGenre = (id) => {
    setGenre(id);
    getFilm(id);
  };

  const deactivateGenre = () => {
    setGenre(null);
  };

  const handleFilmPress = (filmId) => {
    navigation.navigate("Detail", { mediaId: filmId, mediaType: mediaType });
  };

  return (
    <View style={styles.genreContainer}>
      <View style={styles.detailBit}>
        <Text style={styles.detailTitle}>GENRES</Text>
        <ScrollView style={styles.detailContentContainer} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContentContainer}
        alwaysBounceHorizontal={false}>
           {Array.isArray(genres) && genres.length > 0 ? (
            genres.map((genre) => (
              <TouchableOpacity
                key={genre.id}
                onPress={() => activateGenre(genre.id)}
              >
                <Text style={styles.detailContent}>{genreNames[genre.id]}</Text>
              </TouchableOpacity>
            )) 
           ) : (
            <Text>No genres found</Text>
          )} 
        </ScrollView>
      </View>

      {genre && (
        <Modal
          transparent={true}
          visible={!!genre}
          onRequestClose={deactivateGenre}
        >
          <TouchableOpacity
            style={styles.fullScreen}
            activeOpacity={1}
            onPress={deactivateGenre}
          >
            <BlurView
              intensity={Platform.OS === "android" ? 130 : 25}
              style={styles.blurView}
              tint="dark"
            >
              <SafeAreaView style={styles.genreFilmsContainer} edges={["top"]}>
                <Text style={styles.genreHeader}>
                  {mediaType === "movie" ? "Movies" : "TV"} in:{" "}
                  {genreNames[genre]}
                </Text>
                {loading ? (
                  <ActivityIndicator size="large" color="#0000ff" />
                ) : (
                  <ScrollView style={styles.genreScrollView}>
                    <View style={styles.filmsContainer}>
                      {films.length > 0 ? (
                        films.map((film) => (
                          <TouchableOpacity
                            key={film.id}
                            onPress={() => handleFilmPress(film.id)}
                          >
                            <Image
                              source={{ uri: img_url + film.poster_path }}
                              style={styles.posterImage}
                            />
                          </TouchableOpacity>
                        ))
                      ) : (
                        <Text style={styles.noResults}>No Results found</Text>
                      )}
                    </View>
                  </ScrollView>
                )}
              </SafeAreaView>
            </BlurView>
          </TouchableOpacity>
        </Modal>
      )}
    </View>
  );
}

export default Genres;
