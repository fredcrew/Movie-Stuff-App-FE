
import { BlurView } from "expo-blur";
import { useNavigation } from "expo-router/react-navigation";
import { useEffect, useState } from "react";
import {
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { getCreditsData, getFilmData } from "../../functions/tmdbFetches";
import { styles } from "./CastCrewSectionStyles";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/w500";

function CastCrew({ mediaId, mediaType }) {
  const [selected, setSelected] = useState("cast");
  const [crewList, setCrewList] = useState([]);
  const [castList, setCastList] = useState([]);
  const [filmData, setFilmData] = useState(null);

  // Consolidating modal state: if this is null, the modal is closed.
  const [personDetails, setPersonDetails] = useState(null);
  const [personDetailsKnownFor, setPersonDetailsKnownFor] = useState([]);
  const [personImages, setPersonImages] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  const navigation = useNavigation();

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        // Fetch credits and film data concurrently for faster initial load
        const [credits, data] = await Promise.all([
          getCreditsData(mediaId, mediaType),
          getFilmData(mediaId, mediaType),
        ]);
        setCastList(credits.castList);
        setCrewList(credits.crewList);
        setFilmData(data);
      } catch (error) {
        console.error("Failed to fetch initial cast/crew data:", error);
      }
    };
    fetchInitialData();
  }, [mediaId, mediaType]);

  const closePersonModal = () => {
    setPersonDetails(null);
    setIsExpanded(false); // Reset expansion state when closing
  };

  const personClicked = async (id) => {
    try {
      const personURL = `https://api.themoviedb.org/3/person/${id}?api_key=${apiKey}`;
      const movieURL = `https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=${apiKey}`;
      const imagesURL = `https://api.themoviedb.org/3/person/${id}/images?api_key=${apiKey}`;

      // Fetch the base person data and movie credits concurrently
      const [responseOne, responseTwo, responseThree] = await Promise.all([
        fetch(personURL),
        fetch(movieURL),
        fetch(imagesURL),
      ]);

      const dataOne = await responseOne.json();
      const dataTwo = await responseTwo.json();
      const dataThree = await responseThree.json();

      // Setup images immediately
      if (dataThree.profiles && dataThree.profiles.length > 0) {
        setPersonImages(dataThree.profiles.slice(0, 9));
      } else {
        setPersonImages([]);
      }

      // Fire off the search fetch (does not need to block the modal from opening)
      fetch(
        `https://api.themoviedb.org/3/search/person?query=${dataOne.name}&api_key=${apiKey}`,
      )
        .then((res) => res.json())
        .then((searchData) => {
          if (searchData.results && searchData.results.length > 0) {
            setPersonDetailsKnownFor(searchData.results[0].known_for);
          } else {
            setPersonDetailsKnownFor([]);
          }
        })
        .catch((err) => console.error("Failed to fetch known_for:", err));

      // Construct and set the final person details object
      setPersonDetails({
        name: dataOne.name,
        biography: dataOne.biography,
        profilePath: dataOne.profile_path
          ? img_url + dataOne.profile_path
          : null,
        knownForDep: dataOne.known_for_department,
        BirthDay: dataOne.birthday,
        movies: dataTwo.cast ? dataTwo.cast.slice(0, 12) : [],
      });
    } catch (error) {
      console.error("Failed to load person details:", error);
    }
  };

  const handleFilmPress = (filmId, type) => {
    closePersonModal();
    navigation.navigate("Detail", { mediaId: filmId, mediaType: type });
  };

  return (
    <View style={styles.castCrewSection}>
      {/* Modern Segmented Control Navigation */}
      <View style={styles.castCrewNav}>
        {["cast", "crew", "more"].map((tab) => (
          <TouchableWithoutFeedback key={tab} onPress={() => setSelected(tab)}>
            <View
              style={[
                styles.navButton,
                selected === tab && styles.activeButton,
              ]}
            >
              <Text
                style={[
                  styles.navText,
                  selected === tab && styles.activeNavText,
                ]}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </View>
          </TouchableWithoutFeedback>
        ))}
      </View>

      <ScrollView style={styles.results} showsVerticalScrollIndicator={false}>
        {selected === "cast" &&
          (castList && castList.length > 0 ? (
            castList.map((member) => (
              <Pressable
                key={`cast-${member.id}`}
                style={styles.result}
                onPress={() => personClicked(member.id)}
              >
                <Image
                  source={{
                    uri:
                      member.profilePath || "https://via.placeholder.com/150",
                  }}
                  style={styles.resultImage}
                />
                <View style={styles.resultTextContainer}>
                  <Text style={styles.resultName} numberOfLines={1}>
                    {member.name}
                  </Text>
                  <Text style={styles.resultCharacter} numberOfLines={1}>
                    {member.character}
                  </Text>
                </View>
              </Pressable>
            ))
          ) : (
            <Text style={styles.emptyText}>No Cast Found</Text>
          ))}

        {selected === "crew" &&
          (crewList && crewList.length > 0 ? (
            crewList.map((member) => (
              <Pressable
                key={`crew-${member.id}`}
                style={styles.result}
                onPress={() => personClicked(member.id)}
              >
                <Image
                  source={{
                    uri:
                      member.profilePath || "https://via.placeholder.com/150",
                  }}
                  style={styles.resultImage}
                />
                <View style={styles.resultTextContainer}>
                  <Text style={styles.resultName} numberOfLines={1}>
                    {member.name}
                  </Text>
                </View>
              </Pressable>
            ))
          ) : (
            <Text style={styles.emptyText}>No Crew Found</Text>
          ))}

        {selected === "more" && filmData && (
          <View>
            <View style={styles.detailBit}>
              <Text style={styles.detailTitle}>PRODUCTION COMPANIES</Text>
              {filmData.productionCompanies &&
              filmData.productionCompanies.length > 0 ? (
                filmData.productionCompanies.map((company, index) => (
                  <View
                    style={styles.detailContentContainer}
                    key={`company-${index}`}
                  >
                    <Text style={styles.detailContent}>{company.name}</Text>
                  </View>
                ))
              ) : (
                <Text style={styles.detailContent}>No Results</Text>
              )}
            </View>

            <View style={styles.detailBit}>
              <Text style={styles.detailTitle}>BUDGET</Text>
              <View style={styles.detailContentContainer}>
                <Text style={styles.detailContent}>
                  {filmData.budget
                    ? `$${filmData.budget.toLocaleString()}`
                    : "N/A"}
                </Text>
              </View>
            </View>

            <View style={styles.detailBit}>
              <Text style={styles.detailTitle}>ORIGINAL LANGUAGE</Text>
              <View style={styles.detailContentContainer}>
                <Text style={styles.detailContent}>
                  {filmData.orginalLanguage === "en"
                    ? "English"
                    : filmData.orginalLanguage || "N/A"}
                </Text>
              </View>
            </View>

            {mediaType === "tv" && (
              <View style={styles.detailBit}>
                <Text style={styles.detailTitle}>NUMBER OF SEASONS</Text>
                <View style={styles.detailContentContainer}>
                  <Text style={styles.detailContent}>
                    {filmData.noSeasons || "N/A"}
                  </Text>
                </View>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Modal is visible strictly when personDetails exists */}
      <Modal visible={!!personDetails} animationType="slide" transparent={true}>
        <Pressable style={styles.personBackdrop} onPress={closePersonModal}>
          <BlurView
            intensity={Platform.OS === "android" ? 100 : 35}
            style={styles.blurView}
            tint="dark"
          >
            {/* TouchableWithoutFeedback prevents taps inside the modal from triggering the backdrop close */}
            <TouchableWithoutFeedback>
              <View style={styles.personModalContainer}>
                {personDetails && personDetails.profilePath ? (
                  <ScrollView
                    style={styles.person}
                    showsVerticalScrollIndicator={false}
                  >
                    <View style={styles.personTop}>
                      <Image
                        source={{ uri: personDetails.profilePath }}
                        style={styles.personImage}
                      />
                      <View style={styles.personInfo}>
                        <Text style={styles.personName}>
                          {personDetails.name}
                        </Text>
                        <Text style={styles.personDep}>
                          {personDetails.knownForDep === "Acting"
                            ? "Actor"
                            : personDetails.knownForDep}
                        </Text>
                        <Text style={styles.personBirthday}>
                          {personDetails.BirthDay
                            ? personDetails.BirthDay.split("-")[0]
                            : "N/A"}
                        </Text>
                      </View>
                    </View>

                    <Pressable onPress={() => setIsExpanded(!isExpanded)}>
                      <Text style={styles.h1Title}>About</Text>
                      <Text
                        style={styles.personBio}
                        numberOfLines={isExpanded ? undefined : 3}
                      >
                        {personDetails.biography || "No biography available."}
                      </Text>
                    </Pressable>

                    {personDetailsKnownFor.length > 0 && (
                      <>
                        <Text style={styles.h1Title}>Known For</Text>
                        <View style={styles.knownFor}>
                          {personDetailsKnownFor.map((movie, index) => (
                            <Pressable
                              key={`known-${index}`}
                              style={styles.knownForMovie}
                              onPress={() =>
                                handleFilmPress(
                                  movie.id,
                                  movie.name ? "tv" : "movie",
                                )
                              }
                            >
                              <Image
                                source={{ uri: img_url + movie.poster_path }}
                                style={styles.knownForImage}
                              />
                            </Pressable>
                          ))}
                        </View>
                      </>
                    )}

                    {personDetails.movies.length > 0 && (
                      <>
                        <Text style={styles.h1Title}>Movies</Text>
                        <View style={styles.knownFor}>
                          {personDetails.movies.map((movie, index) => (
                            <Pressable
                              key={`movie-${index}`}
                              style={styles.knownForMovie}
                              onPress={() =>
                                handleFilmPress(
                                  movie.id,
                                  movie.Name ? "tv" : "movie",
                                )
                              }
                            >
                              <Image
                                source={{ uri: img_url + movie.poster_path }}
                                style={styles.knownForImage}
                              />
                            </Pressable>
                          ))}
                        </View>
                      </>
                    )}

                    {personImages.length > 0 && (
                      <>
                        <Text style={styles.h1Title}>Images</Text>
                        <View style={styles.knownFor}>
                          {personImages.map((image, index) => (
                            <Image
                              key={`img-${index}`}
                              source={{ uri: img_url + image.file_path }}
                              style={styles.knownForImage}
                            />
                          ))}
                        </View>
                      </>
                    )}
                  </ScrollView>
                ) : (
                  <View style={styles.loadingContainer}>
                    <Text style={styles.noPersonDetails}>Loading...</Text>
                  </View>
                )}
              </View>
            </TouchableWithoutFeedback>
          </BlurView>
        </Pressable>
      </Modal>
    </View>
  );
}

export default CastCrew;
