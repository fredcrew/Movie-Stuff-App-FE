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

function FavYears({ friendData }) {
  const [active, setActive] = useState(false);

  // Return null instead of a rogue Text component if data is entirely missing
  if (!friendData || !friendData.topYears) {
    return null;
  }

  const newData = friendData.topYears.map((item, index) => ({
    value: parseFloat(item.percentage),
    label: item.year + "0s",
    frontColor: ["#FF5733", "#33FF57", "#3357FF", "#FF33A1"][index % 4],
  }));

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
          MOST POPULAR DECADE
        </Text>
        
        <View>
          {friendData && friendData.topYears.length > 0 ? (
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
                {friendData.topYears[0].year}0s - {friendData.topYears[0].percentage}%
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

export default FavYears;