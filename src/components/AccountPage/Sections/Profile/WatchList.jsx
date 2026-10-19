import { BlurView } from "expo-blur";
import * as SecureStore from "expo-secure-store";
import { useCallback, useEffect, useState } from "react";
import {
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import { backendURL } from "../../../../constants/backendURL";
import MovieCard from "../../../global/MovieCard/MovieCard";
import styles from "./WatchListStyles";
const img_url = "https://image.tmdb.org/t/p/w500";
const api_key = process.env.EXPO_PUBLIC_API_KEY;




function WatchList() {
  const [watchLists, setWatchLists] = useState(null);
  const [fetchedData, setFetchedData] = useState([]);
  const [showCreateWatchList, setShowCreateWatchList] = useState(false);
  const [watchListName, setWatchListName] = useState("");
  const [currentWatchlist, setCurrentWatchlist] = useState(0);
  const [deletePrompt, setDeletePrompt] = useState("Delete Watchlist");

  useEffect(() => {
    const getWatchLists = async () => {
      try {
        const token = await SecureStore.getItemAsync("token");

        const response = await fetch(`${backendURL}/api/getWatchLists`, {
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        });

        const data = await response.json();
        setWatchLists(data.WatchLists);
      } catch (error) {
        throw error;
      }
    };
    getWatchLists();
  }, []);

  const fetchMediaDetails = useCallback(async (media) => {
    const url = `https://api.themoviedb.org/3/${media.type}/${media.mediaId}?api_key=${api_key}`;


    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch");
      }
      const data = await response.json();

      return data;
    } catch (error) {
      return null;
    }
  }, []);

  const showCurrentWatchlist = useCallback(
    async (index) => {
      setCurrentWatchlist(index);
      if (Array.isArray(watchLists) && watchLists.length > 0) {
        const current = watchLists[index].media;

        try {
          const fetchedDetails = await Promise.all(
            current.map((media) => fetchMediaDetails(media)),
          );
          const validDetails = fetchedDetails.filter(
            (detail) => detail !== null,
          );

          setFetchedData(validDetails.reverse());
        } catch (error) {
          throw error;
        }
      }
    },
    [watchLists, fetchMediaDetails],
  );

  useEffect(() => {
    if (watchLists) {
      showCurrentWatchlist(0);
    }
  }, [watchLists, showCurrentWatchlist]);

  const creatWatchlistMenu = () => {
    setShowCreateWatchList(true);
  };

  const exitWatchListMenu = () => {
    setShowCreateWatchList(false);
  };

  const createWatchList = async () => {
    if (watchListName === "") {
      return;
    }
    exitWatchListMenu();
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(
        `${backendURL}/api/createWatchList?watchlistName=${watchListName}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        },
      );

      if (response.status === 201) {
        const newWatchlist = {
          WatchListName: watchListName,
          media: [],
        };
        setWatchListName("");
        setWatchLists((prevWatchLists) => [...prevWatchLists, newWatchlist]);
      }
    } catch (error) {
      throw error;
    }
  };

  const handleClick = () => {
    if (deletePrompt === "Delete Watchlist") {
      setDeletePrompt("Are You Sure?");
    } else {
      deleteWatchlist();
    }
  };

  const deleteWatchlist = async () => {
    try {
      const token = await SecureStore.getItemAsync("token");

      const response = await fetch(
        `${backendURL}/api/deleteWatchlist?watchlist=${currentWatchlist}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        },
      );

      if (response.status === 201) {
        setDeletePrompt("Delete Watchlist");
        getWatchLists();
      } else {
      }
    } catch (error) {
      throw error;
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.watchlistTitle}>WatchLists</Text>

      <View style={styles.watchlistContainer}>
        <ScrollView horizontal contentContainerStyle={styles.nav}>
          {Array.isArray(watchLists) && watchLists.length > 0 ? (
            watchLists.map((watchlist, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.navButton,
                  currentWatchlist === index && styles.activeNavButton,
                ]}
                onPress={() => showCurrentWatchlist(index)}
              >
                <Text style={styles.navButtonText}>
                  {watchlist.WatchListName}
                </Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.noWatchlistsText}>No WatchLists Found</Text>
          )}

          <TouchableOpacity
            style={styles.addWatchlistButton}
            onPress={creatWatchlistMenu}
          >
            <Text style={styles.addWatchlistText}>Add Watchlist</Text>
            <Icon name="plus" type="font-awesome" size={15} color="white" />
          </TouchableOpacity>
        </ScrollView>
        
        <View style={styles.watchlistFilms}>
        {Array.isArray(fetchedData) && fetchedData.length > 0 ? (
          fetchedData.map((film) => (
              <MovieCard
                title={film.title || film.name}
                key={film.id}
                imgURL={img_url}
                posterPath={film.poster_path}
                id={film.id}
                voteAverage={film.vote_average}
                voteCount={film.vote_count}
                mediaType="movie"
                YTRANSFORM={-10}
              />
          ))
        ) : (
          <View></View>
        )}
        </View>


        {Array.isArray(watchLists) && watchLists.length > 0 && (
          <TouchableOpacity style={styles.deleteButton} onPress={handleClick}>
            <Text style={styles.deleteButtonText}>{deletePrompt}</Text>
          </TouchableOpacity>
        )}
      </View>

      {showCreateWatchList && (
        <Modal
          transparent={true}
          visible={showCreateWatchList}
          animationType="slide"
          onRequestClose={exitWatchListMenu}
        >
          <BlurView intensity={20} style={styles.blurView} tint="dark">
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Let's Create your WatchList</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="WatchList Name"
                value={watchListName}
                onChangeText={(text) => setWatchListName(text)}
              />
              <View style={styles.modalButtonGroup}>
                <TouchableOpacity
                  style={styles.modalButton}
                  onPress={exitWatchListMenu}
                >
                  <Text style={styles.modalButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.createButton]}
                  onPress={createWatchList}
                >
                  <Text style={styles.modalButtonText}>Create</Text>
                </TouchableOpacity>
              </View>
            </View>
          </BlurView>
        </Modal>
      )}
    </ScrollView>
  );
}

export default WatchList;
