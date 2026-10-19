import { useNavigation } from "expo-router/react-navigation";
import { useCallback, useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ModalDropdown from "react-native-modal-dropdown";
import { styles } from "./discoverStyles";

const apikey = "bacf2fc34ab8b71db7949942e4b1d87f";
const imageURL = "https://image.tmdb.org/t/p/w500";

const Discover = () => {
  const [people, setPeople] = useState("");
  const [results, setResults] = useState([]);
  const [searchValue, setSearchValue] = useState("");

  const [discoverMovie, setDiscoverMovie] = useState({
    personID: "",
    selectedGenres: [],
    lteRuntime: "",
    gteRuntime: "",
    lteRelease: "",
    gteRelease: "",
    gteRating: "",
    lteRating: "",
  });

  const navigation = useNavigation();

  const genres = [
    "Action",
    "Sci-Fi",
    "Drama",
    "Comedy",
    "Romance",
    "Western",
    "Horror",
    "Musical",
  ];

  const genreIDs = {
    Action: 28,
    "Sci-Fi": 878,
    Drama: 18,
    Comedy: 35,
    Romance: 10749,
    Western: 37,
    Horror: 27,
    Musical: 10402,
  };

  const movieLength = [
    "Select Film Lengths...",
    "<90 mins",
    "90-120 mins",
    "120-150 mins",
    "150-180 mins",
    ">180 mins",
  ];

  const lengthValues = {
    "<90 mins": { lte: 90 },
    "90-120 mins": { lte: 120, gte: 90 },
    "120-150 mins": { lte: 150, gte: 120 },
    "150-180 mins": { lte: 180, gte: 150 },
    ">180 mins": { gte: 180 },
  };

  const releaseDate = [
    "Select Release Dates...",
    "<1940",
    "1940-1960",
    "1960-1980",
    "1980-2000",
    "2000-Present",
  ];

  const releaseValues = {
    "<1940": { lte: "1940-01-01", gte: "1900-01-01" },
    "1940-1960": { lte: "1960-01-01", gte: "1940-01-01" },
    "1960-1980": { lte: "1980-01-01", gte: "1960-01-01" },
    "1980-2000": { lte: "2000-01-01", gte: "1980-01-01" },
    "2000-Present": { gte: "2000-01-01" },
  };

  const voteAverages = [
    "Select Ratings...",
    "<50%",
    "50%-65%",
    "65%-80%",
    "80%-90%",
    "90%-100%",
    "75%-100%",
  ];

  const voteValues = {
    "<50%": { lte: "5", gte: "0" },
    "50%-65%": { lte: "6.5", gte: "5" },
    "65%-80%": { lte: "8", gte: "6.5" },
    "80%-90%": { lte: "9", gte: "8" },
    "90%-100%": { lte: "10", gte: "9" },
    "75%-100%": { lte: "10", gte: "7.5" },
  };

  const handleLengthClick = (index, value) => {
    const length = movieLength[index];
    if (lengthValues[length]) {
      const lengths = lengthValues[length];
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRuntime: lengths.gte || "",
        lteRuntime: lengths.lte || "",
      }));
    } else {
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRuntime: "",
        lteRuntime: "",
      }));
    }
  };

  const handleReleaseClick = (index, value) => {
    const release = releaseDate[index];
    if (releaseValues[release]) {
      const dates = releaseValues[release];
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRelease: dates.gte || "",
        lteRelease: dates.lte || "",
      }));
    } else {
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRelease: "",
        lteRelease: "",
      }));
    }
  };

  const handleScoreClick = (index) => {
    const score = voteAverages[index];
    if (voteValues[score]) {
      const rating = voteValues[score];
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRating: rating.gte || "",
        lteRating: rating.lte || "",
      }));
    } else {
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRating: "",
        lteRating: "",
      }));
    }
  };

  const getPeople = async (searchTerm) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/person?query=${searchTerm}&api_key=${apikey}`,
      );
      const data = await response.json();
      setPeople(data.results.slice(0, 4));
    } catch (error) {
      throw error;
    }
  };

  const handleGenreSelect = (genre) => {
    setDiscoverMovie((prevState) => {
      const isSelected = prevState.selectedGenres.includes(genreIDs[genre]);
      const newSelectedGenres = isSelected
        ? prevState.selectedGenres.filter(
            (selectedGenre) => selectedGenre !== genreIDs[genre],
          )
        : [...prevState.selectedGenres, genreIDs[genre]];
      return {
        ...prevState,
        selectedGenres: newSelectedGenres,
      };
    });
  };

  const handlePersonClick = (personid) => {
    setDiscoverMovie((prevState) => ({
      ...prevState,
      personID: personid,
    }));
  };

  useEffect(() => {
    getFilms();
  }, [discoverMovie]);

  const getFilms = useCallback(async () => {
    const {
      personID,
      selectedGenres,
      lteRuntime,
      gteRuntime,
      lteRelease,
      gteRelease,
      gteRating,
      lteRating,
    } = discoverMovie;

    let queries = [];

    if (personID !== "") {
      queries.push(`with_people=${personID}`);
    }

    if (lteRelease !== "") {
      queries.push(`primary_release_date.lte=${lteRelease}`);
    }

    if (gteRelease !== "") {
      queries.push(`primary_release_date.gte=${gteRelease}`);
    }

    if (gteRuntime !== "") {
      queries.push(`with_runtime.gte=${gteRuntime}`);
    }

    if (lteRuntime !== "") {
      queries.push(`with_runtime.lte=${lteRuntime}`);
    }

    if (gteRating !== "") {
      queries.push(`vote_average.gte=${gteRating}`);
    }

    if (lteRating !== "") {
      queries.push(`vote_average.lte=${lteRating}`);
    }

    if (selectedGenres.length > 0) {
      queries.push(`with_genres=${selectedGenres.join(",")}`);
    }

    const queryString = queries.length > 0 ? `&${queries.join("&")}` : "";

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${apikey}${queryString}`,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.status_message || "Failed to fetch data");
      }

      setResults(data.results);
    } catch (error) {
      throw error;
    }
  }, [discoverMovie]);

  return (
    <View contentContainerStyle={styles.container}>
      <View style={styles.filters}>
        <ModalDropdown
          style={styles.dropdown}
          textStyle={styles.dropdownText}
          dropdownTextStyle={styles.dropdownText}
          dropdownStyle={styles.dropdownStyle}
          options={movieLength}
          onSelect={(index, value) => handleLengthClick(index, value)}
          defaultValue="Select Film Lengths..."
        />

        <ModalDropdown
          style={styles.dropdown}
          textStyle={styles.dropdownText}
          dropdownTextStyle={styles.dropdownText}
          dropdownStyle={styles.dropdownStyle}
          options={releaseDate}
          onSelect={(index, value) => handleReleaseClick(index, value)}
          defaultValue="Select Release Dates..."
        />

        <ModalDropdown
          style={styles.dropdown}
          textStyle={styles.dropdownText}
          dropdownTextStyle={styles.dropdownText}
          dropdownStyle={styles.dropdownStyle}
          options={voteAverages}
          onSelect={(index, value) => handleScoreClick(index, value)}
          defaultValue="Select Ratings..."
        />

        <View>
          <TextInput
            style={styles.input}
            placeholder="Search by People..."
            placeholderTextColor={"lightblue"}
            value={searchValue}
            onChangeText={(text) => {
              setSearchValue(text);
              getPeople(text);
            }}
          />

          {people && people.length > 0 && (
            <View style={styles.dropdownContainer}>
              {people.map((person) => (
                <TouchableOpacity
                  key={person.id}
                  onPress={() => {
                    handlePersonClick(person.id);
                    setPeople([]);
                  }}
                  style={styles.personButton}
                >
                  <Image
                    source={{ uri: imageURL + person.profile_path }}
                    style={styles.personPhoto}
                  />
                  <Text style={styles.personName}>{person.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </View>

      <View style={styles.genreSelection}>
        <View style={styles.genreButtonContainer}>
          {genres.map((genre) => (
            <TouchableOpacity
              key={genre}
              style={[
                styles.genreButton,
                discoverMovie.selectedGenres.includes(genreIDs[genre]) &&
                  styles.genreButtonSelected,
              ]}
              onPress={() => handleGenreSelect(genre)}
            >
              <Text style={styles.genreText}>{genre}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView
        horizontal
        contentContainerStyle={styles.resultsContainer}
        snapToAlignment="center"
        snapToInterval={290}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
      >
        {results && results.length > 0 ? (
          results.map((movie, key) => (
            <View style={styles.filmContainer} key={key}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("Detail", {
                    mediaId: movie.id,
                    mediaType: "movie",
                  })
                }
              >
                <Image
                  style={styles.movieImage}
                  source={{ uri: `${imageURL}${movie.poster_path}` }}
                />
              </TouchableOpacity>
              <View style={styles.movieDetails}>
                <Text style={styles.movieInfo}>
                  {Math.round(movie.vote_average * 10)}%{"     "}|{"     "}
                  {movie.release_date.substring(0, 4)}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <Text style={styles.noResults}>No results found</Text>
        )}
      </ScrollView>
    </View>
  );
};

export default Discover;
