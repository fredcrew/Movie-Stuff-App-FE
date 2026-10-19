import { BlurView } from "expo-blur";
import { useState } from "react";
import {
  Dimensions,
  Modal,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { genrestyles } from "./favGenresStyles";

const { width } = Dimensions.get("window");

function FavGenresRatings({ friendData }) {
  const [active, setActive] = useState(false);

  // Return null safely if data is missing instead of a rogue Text component
  if (!friendData || !friendData.topGenreRatings) {
    return null;
  }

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
    878: "Sci-Fi",
    10770: "TV Movie",
    53: "Thriller",
    10752: "War",
    37: "Western",
    10759: "Act & Adv",
    10762: "Kids",
    10763: "News",
    10764: "Reality",
    10765: "Sci-Fi & Fant",
    10766: "Soap",
    10767: "Talk",
    10768: "War & Pol",
  };

  const chartData = friendData.topGenreRatings.map((item, index) => ({
    value: parseFloat(item.averageRating),
    label: genreNames[item.genre] || "Other", // Added fallback
    frontColor: ["#FFB347", "#91F291", "#5DADE2", "#E59866"][index % 4],
  }));

  // Safely grab the top genre name
  const topGenreName = genreNames[friendData.topGenreRatings[0]?.genre] || "Other";

  return (
    <>
      {/* Modernized List Card */}
      <TouchableOpacity 
        style={{
          backgroundColor: "#1e2a38", // Matches the new grid cards
          padding: 16,
          borderRadius: 12,
          marginBottom: 10,
          borderWidth: 1,
          borderColor: "#2c3e50"
        }} 
        onPress={() => setActive(true)}
      >
        <Text style={{ 
          fontFamily: "Roboto", 
          fontWeight: "600", 
          fontSize: 12, 
          color: "#8ca0b3", 
          letterSpacing: 0.5, 
          marginBottom: 8 
        }}>
          HIGHEST RATED GENRE
        </Text>
        
        <View>
          {friendData.topGenreRatings.length > 0 ? (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between" // Safely pushes text left and chart right!
              }}
            >
              <Text style={{ 
                fontSize: 20, 
                color: "#ffffff", 
                fontWeight: "bold" 
              }}>
                {topGenreName} - {friendData.topGenreRatings[0].averageRating}%
              </Text>
              
              {/* Removed the negative margin, flexbox handles the spacing now */}
              <View style={{ width: 60, height: 20 }}>
                <BarChart
                  data={chartData}
                  width={60}
                  height={18}
                  barWidth={12}
                  spacing={3}
                  hideRules
                  hideYAxisText
                  hideAxesAndRules
                  yAxisLabelTextStyle={{ display: "none" }}
                  xAxisLabelTextStyle={{ display: "none" }}
                  xAxisThickness={0}
                  yAxisThickness={0}
                  barBorderRadius={2}
                />
              </View>
            </View>
          ) : (
            <Text style={{ color: "white" }}>No Results</Text>
          )}
        </View>
      </TouchableOpacity>

      {active && (
        <Modal
          transparent={true}
          visible={active} // Cleaned up from !!active
          onRequestClose={() => setActive(false)}
        >
          <TouchableOpacity
            style={genrestyles.fullScreen}
            onPress={() => setActive(false)}
            activeOpacity={1} // Prevents the modal from dimming when tapped
          >
            <BlurView
              intensity={Platform.OS === "android" ? 130 : 25}
              style={genrestyles.blurView}
              tint="dark"
            >
              <Text style={{ 
                color: "white", 
                fontSize: 20,
                fontWeight: "bold", 
                marginBottom: 15, 
                letterSpacing: 1
                }}>
                  Average Rating (%)
              </Text>
              <View style={genrestyles.chartContainer}>
                <BarChart
                data={chartData}
                width={width * 0.75} // Slightly widened the chart area to ensure the last bar isn't cut off
                height={400}
                barWidth={width / 11} // Slightly thinned the bars so they fit better on smaller screens
                spacing={20} // <--- 1. Reduced from 35 to pull the bars closer together!
                hideRules
                xAxisThickness={0}
                barBorderRadius={10}
                yAxisLabelTextStyle={{ color: "cyan" }}
                yAxisTextStyle={{ color: "cyan" }}
                xAxisLabelTextStyle={{ 
                  color: "cyan", 
                  width: 100,
                  textAlign: "center", 
                  transform: [
                    { translateX: -25 }, // <--- 2. Nudges the labels to the left (use a positive number to nudge right)
                    { rotate: "-45deg" }
                  ]
                }}
                xAxisLabelsVerticalShift={20} 
              />
              </View>
            </BlurView>
          </TouchableOpacity>
        </Modal>
      )}
    </>
  );
}

export default FavGenresRatings;