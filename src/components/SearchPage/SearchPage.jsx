import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "./SearchPageStyles";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/w300";

const SearchPageMain = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [mediaType, setMediaType] = useState("movie");
  const router = useRouter();

  const searchBarRef = useRef(null);

  useEffect(() => {
    if (searchBarRef.current) {
      searchBarRef.current.focus();
    }
  }, []);

  const sortResults = useCallback(
    (results) => {
      const withProfilePath = results.filter((result) =>
        mediaType === "person" ? result.profile_path : result.poster_path
      );
      const withoutProfilePath = results.filter((result) =>
        mediaType === "person" ? !result.profile_path : !result.poster_path
      );
      return [...withProfilePath, ...withoutProfilePath];
    },
    [mediaType]
  );

  useEffect(() => {
    async function getSearchResults() {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/search/${mediaType}?query=${searchTerm}&api_key=${apiKey}`
        );
        const data = await response.json();
        const sortedResults = sortResults(data.results);
        setSearchResults(sortedResults);
      } catch (error) {
        throw error;
      }
    }
    getSearchResults();
  }, [searchTerm, mediaType, sortResults]);

  return (
    <ScrollView style={styles.container}>
      <TextInput
        style={styles.searchBar}
        placeholder="Search..."
        value={searchTerm}
        onChangeText={(text) => setSearchTerm(text)}
        ref={searchBarRef}
        placeholderTextColor={"cyan"}
      />
      <View style={styles.buttonsMain}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setMediaType("movie")}
        >
          <Text style={styles.buttonText}>Movies</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setMediaType("tv")}
        >
          <Text style={styles.buttonText}>Shows</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setMediaType("person")}
        >
          <Text style={styles.buttonText}>People</Text>
        </TouchableOpacity>
      </View>

      {searchResults.map((search) => (
        <View key={search.id} style={styles.mediaContainer}>
          {mediaType === "movie" && (
            <TouchableOpacity
              style={styles.media}
              onPress={() => {
                router.push({
                  pathname: "/movie/[id]",
                  params: { id: search.id, type: 'movie' },
                });
              }}
            >
              <Image
                source={{ uri: `${img_url}${search.poster_path}` }}
                style={styles.poster}
                resizeMode="cover"
              />
              <View style={styles.movieInfo}>
                <Text style={styles.title}>{search.title}</Text>
                <Text style={styles.release}>
                  {search.release_date
                    ? search.release_date.substring(0, 4)
                    : ""}
                </Text>

                <Text style={styles.overview}>{search.overview}</Text>
              </View>
              <Text style={styles.rating}>
                {search.vote_count !== 0
                  ? `${Math.round(search.vote_average * 10)}%`
                  : "N/A"}
              </Text>
            </TouchableOpacity>
          )}

          {mediaType === "tv" && (
            <TouchableOpacity
              style={styles.media}
              onPress={() => {
                 router.push({
                  pathname: "/movie/[id]",
                  params: { id: search.id, type: 'tv' },
                });
              }}
            >
              <Image
                source={{ uri: `${img_url}${search.poster_path}` }}
                style={styles.poster}
                resizeMode="cover"
              />
              <View style={styles.movieInfo}>
                <Text style={styles.title}>{search.name}</Text>
                <Text style={styles.release}>
                  {search.first_air_date
                    ? search.first_air_date.substring(0, 4)
                    : ""}
                </Text>
                <Text style={styles.overview}>{search.overview}</Text>
              </View>
              <Text style={styles.rating}>
                {search.vote_count !== 0
                  ? `${Math.round(search.vote_average * 10)}%`
                  : "N/A"}
              </Text>
            </TouchableOpacity>
          )}

          {mediaType === "person" && (
            <View style={styles.media}>
              <Image
                source={{ uri: `${img_url}${search.profile_path}` }}
                style={styles.poster}
                resizeMode="cover"
              />
              <View style={styles.personInfo}>
                <Text style={styles.title}>{search.name}</Text>
                <Text style={styles.release}>
                  {search.known_for_department}
                </Text>
                <Text style={styles.overview}>{search.overview}</Text>
              </View>
              <ScrollView
                horizontal
                style={styles.personKnownFor}
                snapToInterval={90}
                decelerationRate="fast"
                showsHorizontalScrollIndicator={false}
              >
                {search.known_for &&
                  Array.isArray(search.known_for) &&
                  search.known_for.map((movie) => (
                    <TouchableOpacity
                      style={styles.personMovie}
                      key={movie.id}
                      onPress={() =>
                         router.push({
                          pathname: "/movie/[id]",
                          params: { id: movie.id, type: 'movie' },
                        })
                      }
                    >
                      <Image
                        source={{ uri: `${img_url}${movie.poster_path}` }}
                        style={styles.personPoster}
                        resizeMode="cover"
                      />
                      <Text
                        style={styles.personKnownForTitle}
                        numberOfLines={1}
                        ellipsizeMode="tail"
                      >
                        {movie.title}
                      </Text>
                    </TouchableOpacity>
                  ))}
              </ScrollView>
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
};

export default SearchPageMain;
