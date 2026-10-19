import React, { useState, useEffect } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "expo-router/react-navigation";
import { styles } from "./MiddleSectionStyles";

const img_url = "https://image.tmdb.org/t/p/w500";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

function SimilarFilms({ mediaId, mediaType }) {
  const [similar, setSimilar] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const getSimilar = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/${mediaType}/${mediaId}/recommendations?api_key=${apiKey}`
        );

        const data = await response.json();
        setSimilar(data.results);
      } catch (error) {
        throw error;
      }
    };
    getSimilar();
  }, [mediaId, mediaType]);

  const handleFilmPress = (film) => {
    navigation.navigate("Detail", {
      mediaId: film.id,
      mediaType: film.title ? "movie" : "tv",
    });
  };

  return (
    <View style={styles.similarSection}>
      <Text style={styles.headerText}>Recommended</Text>
      <ScrollView horizontal contentContainerStyle={styles.similarFilmsParent}>
        {similar &&
          similar.slice(0, 16).map((film) => (
            <TouchableOpacity
              key={film.id}
              style={styles.similarFilm}
              onPress={() => handleFilmPress(film)}
            >
              <Image
                source={{ uri: img_url + film.poster_path }}
                style={styles.similarFilmPoster}
                alt="Movie Stuff"
              />
            </TouchableOpacity>
          ))}
      </ScrollView>
    </View>
  );
}

export default SimilarFilms;
