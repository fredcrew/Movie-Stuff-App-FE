import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    Modal,
    ScrollView,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as SecureStore from "expo-secure-store";
import BottomStats from "../components/AccountPage/StatsPage/bottomStats";
import styles from "../components/AccountPage/StatsPage/statsPageStyles";
import TopBar from "../components/AccountPage/StatsPage/topBar";
import { backendURL } from "../constants/backendURL";

const imageURL = "https://image.tmdb.org/t/p/w92";

function StatsPage() {
  const [data, setData] = useState({});
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [loading, setLoading] = useState(true);

  const { friendUserName } = useLocalSearchParams();
  const router = useRouter();


  useEffect(() => {
    const getData = async () => {
      try {
        const token = await SecureStore.getItemAsync("token");
        const response = await fetch(
          `${backendURL}/api/getStatsDetails?friendUserName=${friendUserName}`,
          {
            headers: {
              "Content-Type": "application/json",
              authorization: `${token}`,
            },
          }
        );

        if (response.ok) {
          const {
            topPeople,
            byYear,
            byMonth,
            user,
            total,
            averageWeek,
            byWeek,
            mostHighRatedGenres,
            mostWGenres,
            byReleaseYear,
          } = await response.json();

          setData({
            topPeople,
            byYear,
            byMonth,
            user,
            total,
            averageWeek,
            byWeek,
            mostHighRatedGenres,
            mostWGenres,
            byReleaseYear,
          });
        } else {
          throw error;
        }
      } catch (error) {
        throw error;
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  const selectedPersonData =
    data.topPeople?.topCast.find((p) => p.name === selectedPerson) ||
    data.topPeople?.topDirectors.find((p) => p.name === selectedPerson);

 if (loading) {
    return (
      <View
        style={{
          flex: 1, // 🚀 This is safer than height/width 100%
          backgroundColor: "#121212", // 🚀 Set your exact dark background color here
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator size="large" color="#00ffcc" />
      </View>
    );
  }

  if (!data) return null;

  return (
    <>
      <ScrollView style={{ flex: 1, backgroundColor: "#1C1C1C" }} contentContainerStyle={styles.main}>
        


 <View style={{ 
        backgroundColor: "#1C1C1C", 
        paddingTop: 0,         // Fills the top notch area safely
        paddingHorizontal: 10,  // Replaces the old global padding
        paddingBottom: 15, 
        zIndex: 10 
      }}>
        <TouchableOpacity 
          onPress={() => router.back()} 
          style={{ flexDirection: "row", alignItems: "center", marginLeft: -8, marginTop: 30, marginBottom: -20 }}
        >
          <Ionicons name="chevron-back" size={30} color="#007AFF" />
          <Text style={{ color: "#007AFF", fontSize: 17, marginLeft: -6 }}>Profile</Text>
        </TouchableOpacity>
      </View>

        <TopBar data={data} />

        <View style={styles.wholeMain}>
          {/* Most Watched Actors Section */}
          <View style={styles.section}>
            <Text style={styles.title}>Most Watched Actors</Text>
            <View style={styles.people}>
              {data.topPeople?.topCast.map((person, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelectedPerson(person.name)}
                  style={[
                    styles.person,
                    selectedPerson === person.name && styles.selectedPerson,
                  ]}
                >
                  <Image
                    source={{ uri: imageURL + person.profile_path }}
                    style={styles.personImage}
                  />
                  <Text style={styles.personText}>{person.name}</Text>
                  <Text style={styles.personCount}>{person.count}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Most Popular Directors Section */}
          <View style={styles.section}>
            <Text style={styles.title}>Most Popular Directors</Text>
            <View style={styles.people}>
              {data.topPeople?.topDirectors.map((person, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelectedPerson(person.name)}
                  style={[
                    styles.person,
                    selectedPerson === person.name && styles.selectedPerson,
                  ]}
                >
                  <Image
                    source={{ uri: imageURL + person.profile_path }}
                    style={styles.personImage}
                  />
                  <Text style={styles.personText}>{person.name}</Text>
                  <Text style={styles.personCount}>{person.count}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {data && <BottomStats data={data} />}
      </ScrollView>

      {/* Modal for selected person’s movies */}
      <Modal
        visible={!!selectedPerson}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedPerson(null)}
      >
        <TouchableWithoutFeedback onPress={() => setSelectedPerson(null)}>
          <BlurView intensity={85} tint="dark" style={{ flex: 1 }} />
        </TouchableWithoutFeedback>

        {selectedPersonData && (
          <>
            <Text
              style={{
                color: "rgba(230, 230, 230, 0.7)",
                marginBottom: 10,
                fontSize: 17,
                textAlign: "center",
                position: "absolute",
                top: 70,
                left: "5%",
                width: "90%",
              }}
            >
              Movies you've watched from {selectedPersonData.name}
            </Text>
            <View style={styles.allPosters}>
              <ScrollView
                scrollEnabled={selectedPersonData.posterPaths.length > 12}
                contentContainerStyle={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                {selectedPersonData.posterPaths.map((poster, idx) => (
                  <Image
                    key={idx}
                    source={{ uri: imageURL + poster }}
                    style={styles.poster}
                  />
                ))}
              </ScrollView>
            </View>
          </>
        )}
      </Modal>
    </>
  );
}

export default StatsPage;
