import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ModalDropdown from "react-native-modal-dropdown";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { backendURL } from "../../constants/backendURL";
import { filmAttributes } from "../../functions/filmAttributes";
import MainRating from "./MainStarRating";
import { styles } from "./RatingSectionStyle";
import StarRating from "./StarRating";

import { BlurView } from "expo-blur";
import Icon from "react-native-vector-icons/FontAwesome";
import TagInput from "./taggingSection";

function RatingSection({
  mediaId,
  mediaType,
  genres = [],
  releaseDate = "",
  runtime = 0,
  mediaData,
  token,
}) {
  const [activated, setActivated] = useState(false);
  const [submitted, setSubmitted] = useState("Submit Rating");
  const [filmReleased, setFilmReleased] = useState(true);
  const [seasonRateShow, setSeasonRateShow] = useState(false);
  const [chosenSeason, setChosenSeason] = useState(1);
  const [review, setReview] = useState({
    mediaId: mediaId,
    Rating: 0,
    Acting: 0,
    Story: 0,
    Review: "",
    FriendsShare: true,
    PublicShare: false,
    Descriptions: ["", ""],
    MediaType: mediaType,
    tags: [],
  });
  const [allSeasonReviews, setAllSeasonReviews] = useState([]);
  const [tagSuggestions, setTagSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleTogglePublic = (newState) => {
    setReview((prevReview) => ({
      ...prevReview,
      PublicShare: newState,
    }));
  };

  const handleToggleFriend = (newState) => {
    setReview((prevReview) => ({
      ...prevReview,
      FriendsShare: newState,
    }));
  };

  const sendReview = async () => {
    try {
      if (review.Rating === 0) {
        return;
      }

      setLoading(true);

      const response = await fetch(`${backendURL}/api/sendReview`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({
          ...review,
          genres: genres.map((genre) => genre.id),
          releaseDate: releaseDate.slice(0, 4),
          runtime,
          title: mediaData.title,
          posterPath: mediaData.poster,
        }),
      });

      if (response.ok) {
        setActivated(false);
        setSubmitted("Submitted");
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const sendSeasonReview = async (e) => {
    e.stopPropagation();

    const allRatingsAreZero = allSeasonReviews.every(
      (review) => review.Rating === 0,
    );

    if (allRatingsAreZero) {
      return;
    }

    if (review.Rating === 0) {
      Alert.alert("Need to give a main review first");
      return;
    }

    allSeasonReviews.push({
      FriendsShare: review.FriendsShare,
      PublicShare: review.PublicShare,
      mediaId,
    });
    try {
      const response = await fetch("/api/sendSeasonReview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
        body: JSON.stringify({ reviews: allSeasonReviews }),
      });

      if (response.status === 201) {
        setActivated(false);
        enableScroll();
        setSubmitted("Submitted");
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    const getReview = async () => {
      try {
        const response = await fetch(
          `${backendURL}/api/getReview?mediaId=${mediaId}`,
          {
            headers: {
              "Content-Type": "application/json",
              authorization: `${token}`,
            },
          },
        );

        const json = await response.json();
        if (!json) return null;

        const data = json.data;

        if (!data) {
          return;
        }

        if (json.allUserTags) {
          setTagSuggestions(json.allUserTags);
        }
        const {
          Acting,
          Review,
          Story,
          Rating,
          Descriptions,
          FriendsShare,
          PublicShare,
          SeasonReviews,
        } = data;

        setAllSeasonReviews(SeasonReviews || []);

        if (response.status === 201) {
          setReview({
            mediaId,
            Rating,
            Acting,
            Story,
            Review,
            PublicShare,
            FriendsShare,
            Descriptions: Descriptions || ["", ""],
            MediaType: mediaType,
            tags: data.tags || [],
          });
        } else {
          setReview({
            mediaId,
            Rating: 0,
            Acting: 0,
            Story: 0,
            Review: "",
            FriendsShare: true,
            PublicShare: false,
            Descriptions: ["", ""],
            MediaType: mediaType,
            tags: data?.tags || [],
          });
          setAllSeasonReviews([]);
        }

        if (response.status === 404) {
          const data = await response.json();
          setFilmReleased(data.isReleased);
        }
      } catch (error) {
        throw error;
      }
    };

    getReview();
  }, [mediaId, mediaType]);

  const updateSectionScore = (score, type) => {
    setReview((prevReview) => ({
      ...prevReview,
      [type]: score,
    }));
  };

  const updateSeasonScore = (score, season) => {
    const existingReview = allSeasonReviews.findIndex(
      (review) => review.seasonNumber === season,
    );

    if (existingReview > -1) {
      setAllSeasonReviews((prevSeasonReviews) => {
        const updatedSeasonReviews = [...prevSeasonReviews];

        updatedSeasonReviews[existingReview] = {
          ...updatedSeasonReviews[existingReview],
          Rating: Number(score),
        };

        return updatedSeasonReviews;
      });
    } else {
      setAllSeasonReviews((prevSeasonReviews) => {
        const updatedSeasonReviews = [...prevSeasonReviews];

        updatedSeasonReviews.push({
          seasonNumber: season,
          Rating: Number(score),
        });

        return updatedSeasonReviews;
      });
    }
  };

  const handleSeasonChange = (seasonIndex) => {
    setChosenSeason(seasonIndex);
  };

  const handleAttributeChange = (value, index) => {
    setReview((prevReview) => {
      const newDescriptions = [...prevReview.Descriptions];
      newDescriptions[index] = value;
      return { ...prevReview, Descriptions: newDescriptions };
    });
  };

  const activateRating = () => {
    setActivated(true);
  };

  const exitRating = (e) => {
    setActivated(false);
  };

  const Type =
    submitted !== "Submitted" && filmReleased ? TouchableOpacity : View;

  const title = mediaType === "movie" ? "Movie" : "Series";

  return (
    <>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          ...styles.container,
        }}
      >
        <TouchableOpacity
          style={[
            styles.rateButton,
            (!token || !filmReleased || submitted === "Submitted") &&
              styles.rateButtonDisabled,
          ]}
          onPress={activateRating}
          disabled={!token || !filmReleased || submitted === "Submitted"}
          activeOpacity={0.8}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Icon
              name="star"
              size={18}
              color={
                !token || !filmReleased || submitted === "Submitted"
                  ? "#8a8a8a"
                  : "white"
              }
            />
            <Text
              style={[
                styles.rateButtonText,
                (!token || !filmReleased || submitted === "Submitted") &&
                  styles.rateButtonTextDisabled,
              ]}
            >
              {!token
                ? "Log In to rate"
                : !filmReleased
                  ? "Yet to be released"
                  : submitted === "Submitted"
                    ? "Submitted"
                    : `Review`}
            </Text>
          </View>
        </TouchableOpacity>

        <Modal
          transparent={true}
          visible={activated}
          animationType="slide"
          onRequestClose={exitRating}
        >
          <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: "rgba(70, 70, 70, 0.9)" }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
          >
            <TouchableOpacity
              style={styles.backdrop}
              activeOpacity={1}
              onPress={exitRating}
            >
              <BlurView
                intensity={Platform.OS === "android" ? 0 : 0}
                style={styles.blurView}
                tint="dark"
              >
                <View style={styles.ratingSection}>
                  {mediaType === "tv" && (
                    <View style={styles.seasonRatingBar}>
                      <TouchableOpacity
                        style={{ flexDirection: "row", alignItems: "center" }}
                        onPress={() => setSeasonRateShow(!seasonRateShow)}
                      >
                        <Text
                          style={{
                            fontSize: 24,
                            color: "white",
                            marginRight: 10,
                          }}
                        >
                          Rate By Season
                        </Text>

                        <MaterialIcons
                          name="arrow-forward-ios"
                          style={{
                            transform: [
                              { rotate: seasonRateShow ? "90deg" : "0deg" },
                            ],
                            transition: "all 0.3s ease-in-out",
                            color: "white",
                          }}
                        />
                      </TouchableOpacity>

                      {seasonRateShow && (
                        <View style={styles.seasons}>
                          {Array.from(
                            { length: mediaData.noSeasons },
                            (_, index) => (
                              <TouchableOpacity
                                key={index}
                                onPress={() => handleSeasonChange(index + 1)}
                              >
                                <Text
                                  style={{
                                    color:
                                      chosenSeason === index + 1
                                        ? "white"
                                        : "grey",
                                  }}
                                >
                                  S:{index + 1}
                                </Text>
                              </TouchableOpacity>
                            ),
                          )}
                        </View>
                      )}
                    </View>
                  )}
                  {submitted !== "Submitted Review" ? (
                    !seasonRateShow ? (
                      <>
                        <MainRating
                          defaultRating={review.Rating}
                          sectionScore={(score) =>
                            updateSectionScore(score, "Rating")
                          }
                        />

                        <View style={styles.categoryRatings}>
                          <View style={styles.categoryRating}>
                            <StarRating
                              sectionScore={(score) =>
                                updateSectionScore(score, "Acting")
                              }
                              defaultRating={review.Acting}
                            />
                            <Text style={styles.categoryName}>Acting</Text>
                          </View>

                          <View style={styles.categoryRating}>
                            <StarRating
                              sectionScore={(score) =>
                                updateSectionScore(score, "Story")
                              }
                              defaultRating={review.Story}
                            />
                            <Text style={styles.categoryName}>Story</Text>
                          </View>
                        </View>

                        <View style={styles.describeSection}>
                          <Text style={styles.describeTitle}>
                            Describe the film:
                          </Text>
                          <View style={styles.pickerContainer}>
                            <ModalDropdown
                              options={[
                                "Select...",
                                ...Object.keys(filmAttributes).map(
                                  (key) => filmAttributes[key],
                                ),
                              ]}
                              defaultValue={
                                review.Descriptions[0] || "Select..."
                              }
                              onSelect={(index) => {
                                const selectedValue =
                                  filmAttributes[
                                    Object.keys(filmAttributes)[index - 1]
                                  ];
                                handleAttributeChange(selectedValue, 0);
                              }}
                              style={styles.dropdown}
                              textStyle={styles.dropdownText}
                              dropdownStyle={styles.dropdownList}
                              dropdownTextStyle={styles.dropdownItem}
                            />

                            <ModalDropdown
                              options={[
                                "Select...",
                                ...Object.keys(filmAttributes).map(
                                  (key) => filmAttributes[key],
                                ),
                              ]}
                              defaultValue={
                                review.Descriptions[1] || "Select..."
                              }
                              onSelect={(index) => {
                                const selectedValue =
                                  filmAttributes[
                                    Object.keys(filmAttributes)[index - 1]
                                  ];
                                handleAttributeChange(selectedValue, 1);
                              }}
                              style={styles.dropdown}
                              textStyle={styles.dropdownText}
                              dropdownStyle={styles.dropdownList}
                              dropdownTextStyle={styles.dropdownItem}
                            />
                          </View>
                        </View>

                        <TextInput
                          style={styles.textarea}
                          multiline
                          value={review.Review}
                          onChangeText={(text) =>
                            setReview({ ...review, Review: text })
                          }
                        />

                        <TouchableOpacity
                          style={styles.submitButton}
                          onPress={sendReview}
                          disabled={loading}
                        >
                          <Text style={styles.submitButtonText}>
                            {submitted}
                          </Text>
                        </TouchableOpacity>
                      </>
                    ) : (
                      <View
                        style={{
                          flexDirection: "column",
                          alignItems: "center",
                        }}
                      >
                        <MainRating
                          defaultRating={
                            allSeasonReviews.find(
                              (review) => review.seasonNumber === chosenSeason,
                            )?.Rating || 0
                          }
                          sectionScore={(Rating) =>
                            updateSeasonScore(Number(Rating), chosenSeason)
                          }
                        />

                        <TouchableOpacity
                          style={styles.submitButton}
                          onPress={sendSeasonReview}
                        >
                          <Text>Submit Rating</Text>
                        </TouchableOpacity>
                      </View>
                    )
                  ) : submitted === "Submitted Review" ? (
                    <View style={styles.ratedSign}>
                      <Text>Your Review has been submitted</Text>
                    </View>
                  ) : null}

                  <View style={styles.advancedSection}>
                    <View style={styles.advancedDetails}>
                      <View style={styles.shareOption}>
                        <Text style={styles.shareTitle}>Friend's Share:</Text>
                        <Switch
                          value={review.FriendsShare}
                          onValueChange={handleToggleFriend}
                        />
                      </View>

                      <View style={styles.shareOption}>
                        <Text style={styles.shareTitle}>Share Publicly:</Text>
                        <Switch
                          value={review.PublicShare}
                          onValueChange={handleTogglePublic}
                        />
                      </View>
                    </View>
                    <TagInput
                      tags={review.tags}
                      tagSuggestions={tagSuggestions}
                      setReview={setReview}
                      onRemove={(tag) =>
                        setReview((r) => ({
                          ...r,
                          tags: r.tags.filter((t) => t !== tag),
                        }))
                      }
                    />
                  </View>
                </View>
              </BlurView>
            </TouchableOpacity>
          </KeyboardAvoidingView>
        </Modal>
      </ScrollView>
    </>
  );
}

export default RatingSection;
