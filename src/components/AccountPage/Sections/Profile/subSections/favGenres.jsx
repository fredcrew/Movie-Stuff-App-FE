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

function FavGenres({ friendData }) {
  const [active, setActive] = useState(false);

  // Return null instead of empty return for React safety
  if (!friendData || !friendData.topGenres) {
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

  const newData = friendData.topGenres.map((item, index) => ({
    value: parseFloat(item.percentage),
    // Added a fallback in case an unmapped genre ID comes through
    label: genreNames[item.genre] || "Other",
    frontColor: ["#FF5733", "#33FF57", "#3357FF", "#FF33A1"][index % 4],
  }));

  // Safely grab the top genre name
  const topGenreName = genreNames[friendData.topGenres[0]?.genre] || "Other";

  return (
    <>
     {/* Modernized List Card replacing styles.detail */}
      <TouchableOpacity 
        style={{
          backgroundColor: "#1e2a38", // Matches the new grid cards
          padding: 16,
          borderRadius: 12,
          marginBottom: 10, // Adds clean spacing between the list items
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
          MOST POPULAR GENRE
        </Text>
        
        {friendData && friendData.topGenres.length > 0 ? (
          <View style={{ 
            flexDirection: "row", 
            alignItems: "center", 
            justifyContent: "space-between" // <--- This safely pushes the text left and chart right!
          }}>
            <Text style={{ 
              fontSize: 20, // Slightly smaller than the grid numbers so it fits perfectly
              color: "#ffffff", 
              fontWeight: "bold" 
            }}>
              {topGenreName} - {friendData.topGenres[0].percentage}%
            </Text>
            
            {/* Removed the negative margin, flexbox handles the spacing now */}
            <View style={{ width: 60, height: 20 }}>
              <BarChart
                data={newData}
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
      </TouchableOpacity>

      {active && (
        <Modal
          transparent={true}
          visible={active} // !!active is redundant since it's already a boolean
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
                data={newData}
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

export default FavGenres;