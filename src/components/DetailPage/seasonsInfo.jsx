import React, { useState, useEffect } from "react";
import {
  Text,
  TouchableOpacity,
  View,
  Modal,
  ScrollView,
  Dimensions,
  Image,
  Platform,
} from "react-native";
import { BlurView } from "expo-blur";
import { LineChart } from "react-native-gifted-charts";
import { styles } from "./seasonsInfoStyles";

const img_url = "https://image.tmdb.org/t/p/w300";
const { width } = Dimensions.get("window");

function SeasonsInfo({ mediaData }) {
  const [activated, setActivated] = useState(false);
  const [season, setSeason] = useState(null);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const checkScreenWidth = ({ window }) => {
      setIsLargeScreen(window.width > 900);
    };

    const subscription = Dimensions.addEventListener(
      "change",
      checkScreenWidth
    );

    return () => {
      subscription?.remove();
    };
  }, []);

  const deactivateGenre = () => {
    setActivated(false);
  };

  const activateGenre = (index) => {
    setActivated(true);
    setSeason(index);
  };

  const chartData = mediaData.seasons
    .filter((season) => season.season_number !== 0)
    .map((season) => ({
      label: `S:${season.season_number}`,
      value: season.vote_average * 10,
    }));

  const data = season !== null ? mediaData.seasons[season - 1] : null;

  return (
    <>
      <View style={styles.detailBit}>
        <Text style={styles.detailTitle}>SEASONS</Text>
        <ScrollView horizontal style={styles.detailContent}>
          {Array.from({ length: mediaData.noSeasons }, (_, index) => (
            <TouchableOpacity
              key={index}
              style={styles.ptag}
              onPress={() => activateGenre(index + 1)}
            >
              <Text>{index + 1}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {activated && data && (
        <Modal transparent visible={activated} onRequestClose={deactivateGenre}>
          <TouchableOpacity style={styles.backdrop} onPress={deactivateGenre}>
            <BlurView
              intensity={Platform.OS === "android" ? 130 : 25}
              style={styles.infoAll}
              tint="dark"
            >
              <Text style={styles.title}>
                {data.name || `Season ${season}`}
              </Text>
              <View style={{ flexDirection: "row", marginTop: 10 }}>
                <Image
                  source={{ uri: img_url + data.poster_path }}
                  style={styles.poster}
                />
                <Text style={styles.description}>{data.overview}</Text>
              </View>

              <View style={{ marginTop: 20 }}>
                <View style={styles.detailBit}>
                  <Text style={styles.detailTitle}>SCORE</Text>
                  <Text style={styles.detailContent}>
                    {data.vote_average * 10}%
                  </Text>
                </View>

                <View style={styles.detailBit}>
                  <Text style={styles.detailTitle}>NUMBER OF EPISODES</Text>
                  <Text style={styles.detailContent}>{data.episode_count}</Text>
                </View>

                <View style={styles.detailBit}>
                  <Text style={styles.detailTitle}>AIR DATE</Text>
                  <Text style={styles.detailContent}>{data.air_date}</Text>
                </View>

                <View style={styles.detailBit}>
                  <Text style={styles.detailTitle}>SEASON</Text>
                  <Text style={styles.detailContent}>{data.season_number}</Text>
                </View>
              </View>

              <View style={{ marginVertical: 40 }}>
                <Text style={styles.chartTitle}>Season Ratings</Text>
                <LineChart
                  data={chartData}
                  width={isLargeScreen ? width * 0.95 : width * 0.9}
                  height={isLargeScreen ? 400 : 250}
                  hideRules
                  xAxisLabelTextStyle={{ color: "white" }}
                  yAxisTextStyle={{ color: "white" }}
                  yAxisLabelTextStyle={{ color: "white" }}
                />
              </View>
            </BlurView>
          </TouchableOpacity>
        </Modal>
      )}
    </>
  );
}

export default SeasonsInfo;
