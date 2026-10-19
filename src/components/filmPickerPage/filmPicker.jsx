import { useNavigation } from "expo-router/react-navigation";
import { useCallback, useEffect, useState } from "react";
import {
  Button,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "./filmPickerStyles";

const api_key = process.env.APIKEY
const img_url = "https://image.tmdb.org/t/p/w500";

const pages = [
  "genre",
  "withoutGenre",
  "releaseDate",
  "length",
  "other",
  "recommendation",
];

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

const genreIDs = {
  Action: 28,
  Adventure: 12,
  Animation: 16,
  Comedy: 35,
  Crime: 80,
  Documentary: 99,
  Drama: 18,
  Family: 10751,
  Fantasy: 14,
  History: 36,
  Horror: 27,
  Music: 10402,
  Mystery: 9648,
  Romance: 10749,
  "Science Fiction": 878,
  "TV Movie": 10770,
  Thriller: 53,
  War: 10752,
  Western: 37,
};

const releaseDateOptions = {
  "<1940": { gte: "1900-01-01", lte: "1939-12-31" },
  "<1960": { gte: "1900-01-01", lte: "1959-12-31" },
  "1960-1980": { gte: "1960-01-01", lte: "1979-12-31" },
  "1980-2000": { gte: "1980-01-01", lte: "1999-12-31" },
  "2000-Present": { gte: "2000-01-01", lte: "2024-12-31" },
  "2010-Present": { gte: "2010-01-01", lte: "2024-12-31" },
  "Last 30 Years": { gte: "1994-01-01", lte: "2024-12-31" },
  "Last 50 Years": { gte: "1974-01-01", lte: "2024-12-31" },
  "Give me everything!": { gte: "", lte: "" },
};

const lengthOptions = {
  "<90 mins": { lte: 90 },
  "1.5-2 hrs": { gte: 90, lte: 120 },
  "2-2.5 hrs": { gte: 120, lte: 150 },
  "2.5-3 hrs": { gte: 150, lte: 180 },
  ">3 hrs": { gte: 180 },
  Anything: { gte: "", lte: "" },
};

const extraOptions = {
  Dystopian: 4565,
  "based on novel or book": 818,
  Epic: 6917,
  intense: 321464,
  "Woman director": 187056,
  silent: 154802,
  "based on play or musical": 10181,
  "rom-com": 9799,
  sequel: 9663,
  "True story": 9672,
  christmas: 207317,
  friendship: 6054,
  "Coming of age": 10683,
  "High school": 6270,
};

const FilmPickerMain = () => {
  const [filterPage, setFilterPage] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({
    genres: [],
    withoutGenres: [],
    releasedate: "Give me everything!",
    length: "Anything",
    other: [],
  });

  const API_URL = "https://api.themoviedb.org/3/discover/movie";

  const [recommendations, setRecommendations] = useState([]);
  const [currentRecommendation, setCurrentRecommendation] = useState(0);

  const navigation = useNavigation();

  const handleNextPage = () => {
    setFilterPage((prevPage) =>
      prevPage + 1 < pages.length ? prevPage + 1 : prevPage,
    );
  };

  const handlePreviousPage = () => {
    setFilterPage((prevPage) => (prevPage - 1 >= 0 ? prevPage - 1 : prevPage));
  };

  const handleOptionSelect = (optionType, optionValue) => {
    setSelectedOptions((prevOptions) => {
      const options = Array.isArray(prevOptions[optionType])
        ? prevOptions[optionType].includes(optionValue)
          ? prevOptions[optionType].filter((opt) => opt !== optionValue)
          : [...prevOptions[optionType], optionValue]
        : optionValue;

      return { ...prevOptions, [optionType]: options };
    });
  };

  const convertGenreNamesToIds = useCallback(
    (names) =>
      Object.keys(genreNames).filter((id) => names.includes(genreNames[id])),
    [],
  );

  const getReleaseDateRange = useCallback(
    (option) => releaseDateOptions[option] || {},
    [],
  );

  const getLengthRange = useCallback(
    (option) => lengthOptions[option] || {},
    [],
  );

  const convertExtraNamesToIds = useCallback(
    (names) => names.map((name) => extraOptions[name]),
    [],
  );

  useEffect(() => {
    if (filterPage === pages.length - 1) {
      const fetchRecommendations = async () => {
        try {
          const genreIds = convertGenreNamesToIds(selectedOptions.genres);
          const withoutGenreIds = convertGenreNamesToIds(
            selectedOptions.withoutGenres,
          );
          const { gte: releaseDateGte, lte: releaseDateLte } =
            getReleaseDateRange(selectedOptions.releasedate);
          const { gte: lengthGte, lte: lengthLte } = getLengthRange(
            selectedOptions.length,
          );
          const extraIds = convertExtraNamesToIds(selectedOptions.other);

          const response = await fetch(
            `${API_URL}?api_key=${api_key}&with_genres=${genreIds.join(
              ",",
            )}&without_genres=${withoutGenreIds.join(
              ",",
            )}&primary_release_date.gte=${releaseDateGte}&primary_release_date.lte=${releaseDateLte}&with_runtime.gte=${lengthGte}&with_runtime.lte=${lengthLte}&with_keywords=${extraIds.join(
              ",",
            )}`,
          );

          const data = await response.json();
          setRecommendations(data.results);
        } catch (error) {
          throw error;
        }
      };
      fetchRecommendations();
    }
  }, [
    filterPage,
    selectedOptions,
    convertExtraNamesToIds,
    convertGenreNamesToIds,
    getLengthRange,
    getReleaseDateRange,
  ]);

  const renderButtons = (options, optionType, displayValues = false) => (
    <ScrollView contentContainerStyle={styles.allButtons}>
      {Object.entries(options).map(([key, value]) => (
        <TouchableOpacity
          key={key}
          style={[
            styles.button,
            Array.isArray(selectedOptions[optionType])
              ? selectedOptions[optionType].includes(
                  displayValues ? key : value,
                )
                ? styles.buttonSelected
                : null
              : selectedOptions[optionType] === (displayValues ? key : value)
                ? styles.buttonSelected
                : null,
          ]}
          onPress={() =>
            handleOptionSelect(optionType, displayValues ? key : value)
          }
        >
          <Text style={styles.buttonText}>{displayValues ? key : key}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      {filterPage === 0 && (
        <View>
          <Text style={styles.headerTitle}>What mood are you in?</Text>
          {renderButtons(genreIDs, "genres", true)}
          <View style={styles.bottomButtons}>
            <Button title="Back" onPress={handlePreviousPage} />
            <Button title="Next" onPress={handleNextPage} />
          </View>
        </View>
      )}

      {filterPage === 1 && (
        <View>
          <Text style={styles.headerTitle}>Now for what you don't want...</Text>
          {renderButtons(genreIDs, "withoutGenres", true)}
          <View style={styles.bottomButtons}>
            <Button title="Back" onPress={handlePreviousPage} />
            <Button title="Next" onPress={handleNextPage} />
          </View>
        </View>
      )}

      {filterPage === 2 && (
        <View>
          <Text style={styles.headerTitle}>
            When do you want the film to be made?
          </Text>
          {renderButtons(releaseDateOptions, "releasedate", true)}
          <View style={styles.bottomButtons}>
            <Button title="Back" onPress={handlePreviousPage} />
            <Button title="Next" onPress={handleNextPage} />
          </View>
        </View>
      )}

      {filterPage === 3 && (
        <View>
          <Text style={styles.headerTitle}>
            Now for the length of the Film...
          </Text>
          {renderButtons(lengthOptions, "length", true)}
          <View style={styles.bottomButtons}>
            <Button title="Back" onPress={handlePreviousPage} />
            <Button title="Next" onPress={handleNextPage} />
          </View>
        </View>
      )}

      {filterPage === 4 && (
        <View>
          <Text style={styles.headerTitle}>Let's fill in the extras...</Text>
          {renderButtons(extraOptions, "other", true)}
          <View style={styles.bottomButtons}>
            <Button title="Back" onPress={handlePreviousPage} />
            <Button title="Next" onPress={handleNextPage} />
          </View>
        </View>
      )}

      {filterPage === 5 && recommendations.length > 0 && (
        <View>
          <Text style={styles.headerTitle}>Your Recommendations are...</Text>
          <TouchableOpacity
            style={styles.recommendation}
            onPress={() => {
              navigation.navigate("MoviePage", {
                mediaId: recommendations[currentRecommendation].id,
                mediaType: "movie",
              });
            }}
          >
            <Image
              source={{
                uri:
                  img_url + recommendations[currentRecommendation].poster_path,
              }}
              style={styles.recommendationImage}
            />
            <View style={styles.recommendationText}>
              <Text style={styles.recommendationTitle}>
                {recommendations[currentRecommendation].title}
              </Text>
              <Text style={styles.recommendationRating}>
                {recommendations[currentRecommendation].vote_average.toFixed(1)}
                /10
              </Text>
              <Text style={styles.recommendationOverview}>
                {recommendations[currentRecommendation].overview}
              </Text>
            </View>
          </TouchableOpacity>
          <View style={styles.navigationButtons}>
            <Button
              title="Previous"
              onPress={() =>
                setCurrentRecommendation(
                  (prev) =>
                    (prev - 1 + recommendations.length) %
                    recommendations.length,
                )
              }
            />
            <Button
              title="Next"
              onPress={() =>
                setCurrentRecommendation(
                  (prev) => (prev + 1) % recommendations.length,
                )
              }
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default FilmPickerMain;
