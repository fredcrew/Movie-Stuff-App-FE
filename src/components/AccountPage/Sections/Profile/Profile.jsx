import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import {
  Image,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import Icon from "react-native-vector-icons/FontAwesome";
import { backendURL } from "../../../../constants/backendURL";
import { styles } from "./ProfileStyles";
import WatchList from "./WatchList";
import Collections from "./subSections/collections";
import FavCategories from "./subSections/favCategories";
import FavGenres from "./subSections/favGenres";
import FavYears from "./subSections/faveYears";
import BarChartWithStars from "./subSections/ratingsBarChart";
import Tags from "./subSections/tags";
import FavGenresRatings from "./subSections/topGenreRatings";
const api_key = process.env.EXPO_PUBLIC_API_KEY;

const imageURL = "https://image.tmdb.org/t/p/w300";

function Profile({ friendData, changeSection, isCurrentUser = true, changeToStats }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [movies, setMovies] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);
  const [posters, setPosters] = useState([null, null, null]);

  const router = useRouter();

  useEffect(() => {
    if (friendData) {
      setPosters(friendData.topThreeFilms);
    }
  }, [friendData]);

  function convertMinutesToHoursMinutes(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = (minutes % 60).toFixed(0);

    return `${hours}hrs ${remainingMinutes}mins`;
  }

  const handleEditClick = () => {
    setIsModalOpen(true);
  };

  const handlePosterClick = (moviePosterPath) => {
    setIsModalOpen(false);

    setPosters((prev) => {
      const safePrev = Array.isArray(prev) ? prev : [null, null, null];
      const updatedPosters = [...safePrev];
      if (currentImage != null) {
        updatedPosters[currentImage] = imageURL + moviePosterPath;
      }
      return updatedPosters;
    });
  };

  const handleSearch = async (value) => {
    if (!value) return;

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${api_key}&query=${value}&language=en-US&page=1`,
      );

      const data = await response.json();

      if (data.results) {
        setMovies(data.results);
      }
    } catch (error) {
      throw error;
    }
  };

  const handleSectionClick = () => {
    changeSection();
  };

  const saveNewFilms = async () => {
    const token = await SecureStore.getItemAsync("token");
    const response = await fetch(`${backendURL}/api/saveTopFilms`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `${token}`,
      },
      body: JSON.stringify({ posters }),
    });

    if (!response.status === 200) {
      alert("Error Occurred, please try again later");
    }
  };

  return (
    <ScrollView style={styles.profile}>
      {friendData?.recentReviews && friendData.recentReviews.length > 0 ? (
        <>
          <View style={styles.topBar}>
            {isCurrentUser && (
              <View style={styles.settingsEdit}>
                <TouchableOpacity
                  style={{ padding: 15 }}
                  onPress={() => router.push("/settings")}
                >
                  <Feather name="settings" style={styles.settings} />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    if (isEditing) {
                      saveNewFilms();
                    }
                    setIsEditing(!isEditing);
                  }}
                  style={styles.editButton}
                >
                  <Text style={{ color: "white", textAlign: "center" }}>
                    {isEditing ? "Save" : "Edit Profile"}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            <Text style={styles.title}>Top Three Recents</Text>
            <View style={styles.bigScreenBarTopThree}>
              <View style={styles.favMovies}>
                {Array.from({ length: 3 }).map((_, index) => {
                  const poster = posters?.[index];
                  return (
                    <View key={index} style={styles.favMovieParent}>
                      {poster ? (
                        <Image
                          source={{ uri: poster }}
                          style={[
                            styles.favMovieImage,
                            isEditing && styles.dimmedImage,
                          ]}
                          resizeMode="cover"
                        />
                      ) : (
                        <View
                          style={[
                            styles.favMovieNull,
                            isEditing && styles.dimmedImage,
                          ]}
                        />
                      )}

                      {isEditing && (
                        <TouchableOpacity
                          style={styles.editOverlay}
                          onPress={() => {
                            handleEditClick();
                            setCurrentImage(index);
                          }}
                        >
                          <Icon
                            name="edit"
                            type="font-awesome"
                            color="white"
                            size={44}
                          />
                        </TouchableOpacity>
                      )}
                    </View>
                  );
                })}
              </View>
            </View>

            <BarChartWithStars ratingCounts={friendData?.ratingCounts} />

            <View style={styles.filmSection}>
              <View style={styles.bar}>
                <Text style={styles.title}>Recent Reviews</Text>
                <TouchableOpacity onPress={handleSectionClick}>
                  <Text style={styles.viewMoreButton}>View all</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.recentFilms}>
                {friendData.recentReviews.length > 0 ? (
                  friendData.recentReviews.map((movie, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() =>
                          router.push({
                            pathname: "/movie/[id]",
                            params: { id: movie.mediaId, type: movie.mediaType },
                        })
                      }
                    >
                      {movie.poster_path && (
                        <Image
                          source={{
                            uri: imageURL + movie.poster_path,
                          }}
                          style={styles.filmImage}
                        />
                      )}
                    </TouchableOpacity>
                  ))
                ) : (
                  <Text>No Recent Reviews</Text>
                )}
              </View>
            </View>

            {friendData && (
              <View style={styles.stats}>
                <View style={styles.statsHeader}>
                  <Text style={styles.title}>Stats</Text>
                  <TouchableOpacity
                    onPress={() =>
                      router.push({
                        pathname: "/stats",
                        params: { friendUserName: friendData.friendUserName },
                      })
                    }
                  >
                    <Text style={styles.viewMoreButton}>View More</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.profileDetails}>
                  <View style={styles.statCard}>
                    <Text style={styles.detailTitle}>5-STAR RATINGS</Text>
                    <Text style={styles.detailText}>{friendData.NoFStars}</Text>
                  </View>
                  
                  <View style={styles.statCard}>
                    <Text style={styles.detailTitle}>AVERAGE SCORE</Text>
                    <Text style={styles.detailText}>
                      {Math.round(friendData.AverageRating * 20)}%
                    </Text>
                  </View>
                  
                  <View style={styles.statCard}>
                    <Text style={styles.detailTitle}>WATCH TIME</Text>
                    <Text style={styles.detailText}>
                      {(friendData.totalHoursWatched / 60).toFixed(1)} <Text style={styles.statUnit}>Hrs</Text>
                    </Text>
                  </View>
                  
                  <View style={styles.statCard}>
                    <Text style={styles.detailTitle}>AVG RUNTIME</Text>
                    <Text style={styles.detailText}>
                      {convertMinutesToHoursMinutes(friendData.averageRuntime)}
                    </Text>
                  </View>
                </View>

                {/* Lower sections remain the same */}
                <View style={{ marginTop: 15 }}>
                  <FavGenres friendData={friendData} />
                  <FavYears friendData={friendData} />
                  <FavCategories friendData={friendData} />
                  <FavGenresRatings friendData={friendData} />
                </View>
              </View>
            )}

            <View style={[styles.filmSection, { marginTop: 40 }]}>
              <Text style={styles.title}>The Five Stars</Text>
              <View style={styles.recentFilms}>
                {friendData.FStarReviews.length > 0 ? (
                  friendData.FStarReviews.reverse().map((movie, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() =>
                        router.push({
                            pathname: "/movie/[id]",
                            params: { id: movie.mediaId, type: movie.mediaType },
                        })
                      }
                    >
                      <Image
                        source={{
                          uri: imageURL + movie.poster_path,
                        }}
                        style={styles.filmImage}
                      />
                    </TouchableOpacity>
                  ))
                ) : (
                  <Text
                    style={{
                      color: "rgba(256, 256, 256, 0.9)",
                      fontSize: 12,
                      marginTop: 6,
                    }}
                  >
                    No Five Star Films
                  </Text>
                )}
              </View>
            </View>
            <Collections collections={friendData?.collections} />

            {friendData && (
              <Tags
                friendUserName={friendData?.friendUserName}
                isCurrentUser={isCurrentUser}
              />
            )}
          </View>
        </>
      ) : (
        <View>
          <Text style={styles.noProfileTitle}>
            Profile will appear when a first review has been completed
          </Text>
          <TouchableOpacity
            style={styles.noProfileSettingsButton}
            onPress={() => {
              navigation.navigate("settings");
            }}
          >
            <Text style={styles.noProfileSettingsButtonText}>Settings</Text>
          </TouchableOpacity>
        </View>
      )}

      {isModalOpen && (
        <Modal
          visible={isModalOpen}
          transparent
          animationType="slide"
          onRequestClose={() => setIsModalOpen(false)}
        >
          <View style={styles.modalOverlayActive}>
            <View style={styles.modalContent}>
              <Text style={styles.modalContentTitle}>Select a Movie</Text>
              <TextInput
                style={styles.modalContentInput}
                placeholder="Search"
                onChangeText={handleSearch}
              />

              <ScrollView contentContainerStyle={styles.results}>
                {movies.map((movie, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handlePosterClick(movie.poster_path)}
                  >
                    <Image
                      source={{
                        uri: `https://image.tmdb.org/t/p/w300${movie.poster_path}`,
                      }}
                      style={styles.resultImage}
                    />
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}
      {isCurrentUser && <WatchList />}
    </ScrollView>
  );
}

export default Profile;
