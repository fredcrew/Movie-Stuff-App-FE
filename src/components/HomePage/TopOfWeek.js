import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { backendURL } from "../../constants/backendURL";
import styles from "./TopOfWeekStyles";

const img_url = "https://image.tmdb.org/t/p/w300";

function TopOfWeek() {
  // Initialize as null so it's easy to check if data exists
  const [topFilm, setTopFilm] = useState(null);
  const [personalFilm, setPersonalFilm] = useState(null);
    const router = useRouter();
  

  useEffect(() => {
    const getMovieStuffFilm = async () => {
      try {
        const response = await fetch(`${backendURL}/api/getMovieStuffFilm`);
        const data = await response.json();

        if (response.status === 200) {
          setTopFilm(data.details);
        }
      } catch (error) {
        return
      }
    };
    getMovieStuffFilm();
  }, []);

  useEffect(() => {
    const getPersonalWeeklyFilm = async () => {
      try {
        const token = await SecureStore.getItemAsync("token");
        if (!token) return;

        const response = await fetch(
          `${backendURL}/api/getPersonalWeeklyFilm`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              authorization: `${token}`,
            },
          },
        );

        const data = await response.json();

        if (response.status === 200) {
          setPersonalFilm(data.details);
        }
      } catch (error) {
        console.error("Failed to fetch Personal Film:", error);
      }
    };
    getPersonalWeeklyFilm();
  }, []);

  return (
    <View style={styles.container}>
      {topFilm?.id && (
        <TouchableOpacity
          style={styles.filmWhole}
          activeOpacity={0.7}
          onPress={() =>
            router.push({
              pathname: "/movie/[id]",
              params: { id: topFilm.id, type: 'movie' },
        })
          }
        >
          <Image
            source={{ uri: img_url + topFilm.poster }}
            style={styles.poster}
            accessibilityLabel="moviestuff film of the week"
          />
          <View style={styles.filmDetails}>
            <Text style={styles.title} numberOfLines={1}>
              Movie Stuff Film Of the Week
            </Text>
            <Text style={styles.filmTitle} numberOfLines={1}>
              {topFilm.title}
            </Text>
          </View>
        </TouchableOpacity>
      )}

      {personalFilm?.id && (
        <TouchableOpacity
          style={styles.filmWhole}
          activeOpacity={0.7}
          onPress={() =>
            router.push({
              pathname: "/movie/[id]",
              params: { id: personalFilm.id, type: 'movie' },
            })
          }
        >
          <Image
            source={{ uri: img_url + personalFilm.poster }}
            style={styles.poster}
            accessibilityLabel="moviestuff personal film of the week"
          />
          <View style={styles.filmDetails}>
            <Text style={styles.title} numberOfLines={1}>
              Your Personal Film of the Week
            </Text>
            <Text style={styles.filmTitle} numberOfLines={1}>
              {personalFilm.title}
            </Text>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default TopOfWeek;
