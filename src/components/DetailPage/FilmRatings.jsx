import { BlurView } from "expo-blur";
import { useEffect, useState } from "react";
import {
  Dimensions,
  Modal,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { PieChart } from "react-native-chart-kit";
import { getFilmRatings } from "../../functions/MongoDBGets";
import Stars from "../global/stars";
import { styles } from "./FilmRatingsStyle";

const { width } = Dimensions.get("window");

function FilmRatings({ mediaId }) {
  const [filmRatings, setFilmRatings] = useState(null);
  const [viewPieChart, setViewPieChart] = useState(false);
  const [pieChartData, setPieChartData] = useState({
    series: [],
    sliceColor: [],
    labels: [],
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const ratings = await getFilmRatings(mediaId);
        setFilmRatings(ratings);
      } catch (error) {
        console.error("Failed to fetch ratings:", error);
      }
    }

    fetchData();
  }, [mediaId]);

  const formatLabel = (label) => {
    return label
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/^./, (str) => str.toUpperCase());
  };

  useEffect(() => {
    // Safely check if filmRatings and SortedDescriptions exist before running logic
    if (filmRatings?.SortedDescriptions) {
      const descriptions = filmRatings.SortedDescriptions.filter(
        (desc) => Object.values(desc)[0] > 0,
      );

      const totalReviews = (filmRatings.NumberReviews || 0) * 2;
      const otherAmount =
        totalReviews -
        descriptions.reduce((acc, desc) => acc + Object.values(desc)[0], 0);

      const hasOther = otherAmount > 0;

      const series = [
        ...descriptions.map((desc) => Object.values(desc)[0]),
        ...(hasOther ? [otherAmount] : []),
      ];

      const sliceColor = [
        "mediumspringgreen",
        "lightslategrey",
        "tomato",
        "grey",
      ].slice(0, series.length);

      const labels = [
        ...descriptions.map((desc) => formatLabel(Object.keys(desc)[0])),
        ...(hasOther ? ["Other"] : []),
      ];

      const formattedPieChartData = series.map((value, index) => ({
        name: labels[index],
        population: value,
        color: sliceColor[index],
        legendFontColor: "#7F7F7F",
        legendFontSize: 15,
      }));

      setPieChartData(formattedPieChartData);
    }
  }, [filmRatings]);

  const chartConfig = {
    backgroundGradientFrom: "#1E2923",
    backgroundGradientTo: "#08130D",
    color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
  };

  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.filmRatingsSection}
          onPress={() => {
            // Safely check if filmRatings is null before checking length
            if (
              !filmRatings?.SortedDescriptions ||
              filmRatings.SortedDescriptions.length < 2
            ) {
              return;
            } else {
              setViewPieChart(true);
            }
          }}
        >
          {filmRatings && filmRatings.Story ? (
            <>
              <Text style={styles.ratingsTitle}>Movie Stuff Ratings</Text>
              <ScrollView contentContainerStyle={styles.ratings}>
                <View style={styles.category}>
                  <View style={styles.starRating}>
                    <Stars
                      score={Math.round((filmRatings.Acting || 0) * 2) / 2}
                      size={width > 768 ? 37 : 30}
                    />
                  </View>
                  <View style={styles.details}>
                    <Text style={styles.categoryName}>Acting</Text>
                    <Text style={styles.categoryRating}>
                      {Math.round((filmRatings.Acting || 0) * 20)}%
                    </Text>
                  </View>
                </View>

                <View style={styles.category}>
                  <View style={styles.starRating}>
                    <Stars
                      score={Math.round((filmRatings.Story || 0) * 2) / 2}
                      size={width > 768 ? 37 : 30}
                    />
                  </View>
                  <View style={styles.details}>
                    <Text style={styles.categoryName}>Story</Text>
                    <Text style={styles.categoryRating}>
                      {Math.round((filmRatings.Story || 0) * 20)}%
                    </Text>
                  </View>
                </View>
              </ScrollView>

              {/* Added optional chaining to prevent crashes during render */}
              {filmRatings?.SortedDescriptions?.length >= 2 && (
                <View style={styles.descriptions}>
                  {filmRatings.SortedDescriptions.map((description, index) => {
                    const label = Object.keys(description)[0];
                    const formattedLabel = formatLabel(label);

                    return (
                      <Text key={index} style={styles.descriptionText}>
                        {formattedLabel}
                      </Text>
                    );
                  })}
                </View>
              )}
              {filmRatings?.SortedDescriptions?.length >= 2 && (
                <Text style={styles.viewChartTitle}>View Pie Chart</Text>
              )}
            </>
          ) : (
            <View style={styles.noReviews}>
              <Text style={{ textAlign: "center", color: "white" }}>
                No Reviews, be the first!
              </Text>
            </View>
          )}
        </TouchableOpacity>

        {viewPieChart && (
          <Modal
            transparent={true}
            visible={viewPieChart}
            onRequestClose={() => setViewPieChart(false)}
            animationType="slide"
          >
            <TouchableOpacity
              style={styles.backdrop}
              onPress={() => setViewPieChart(false)}
            >
              <BlurView
                intensity={Platform.OS === "android" ? 130 : 25}
                style={styles.blurView}
                tint="dark"
              >
                {pieChartData.length > 0 ? (
                  <PieChart
                    data={pieChartData}
                    width={width - 10}
                    height={width - 150}
                    chartConfig={chartConfig}
                    accessor={"population"}
                    backgroundColor={"transparent"}
                  />
                ) : (
                  <Text>Loading...</Text>
                )}
              </BlurView>
            </TouchableOpacity>
          </Modal>
        )}
      </View>
    </>
  );
}

export default FilmRatings;
