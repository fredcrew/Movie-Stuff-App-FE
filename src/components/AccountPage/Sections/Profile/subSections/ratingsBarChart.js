import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { BarChart } from "react-native-chart-kit";
import FontAwesome from "react-native-vector-icons/FontAwesome";

const screenWidth = Dimensions.get("window").width;

const RatingBarChart = ({ ratingCounts }) => {
  const labels = ratingCounts?.map((item) => String(item.rating)) || [
    "0.5",
    "1",
    "1.5",
    "2",
    "2.5",
    "3",
    "3.5",
    "4",
    "4.5",
    "5",
  ];
  const data = ratingCounts?.map((item) => item.count) || [
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  ];

  return (
    <View style={styles.container}>
      <FontAwesome
        name="star"
        size={16}
        color="yellow"
        style={{ marginRight: -70 }}
      />
      <BarChart
        data={{
          labels: labels,
          datasets: [
            {
              data: data,
            },
          ],
        }}
        width={screenWidth * 0.8} // adjust as needed
        height={90}
        fromZero
        showValuesOnTopOfBars={false}
        chartConfig={{
          barPercentage: screenWidth > 600 ? 2 : 0.7,
          backgroundGradientFrom: "transparent",
          backgroundGradientFromOpacity: 0,
          backgroundGradientTo: "transparent",
          backgroundGradientToOpacity: 0,
          fillShadowGradient: "#4CAF50", // bar fill color
          fillShadowGradientOpacity: 1,
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(169, 169, 169, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(169, 169, 169, ${opacity})`,
          style: {
            borderRadius: 5,
            marginLeft: 0,
          },
          propsForBackgroundLines: {
            strokeWidth: 0, // hides grid lines
          },
        }}
        style={{
          marginLeft: 8,
          marginRight: 8,
          borderRadius: 5,
        }}
        withHorizontalLabels={false}
        withVerticalLabels={false}
        withInnerLines={false}
        withCustomBarColorFromData={false}
        flatColor={true}
      />
      {[...Array(5)].map((_, i) => (
        <FontAwesome
          key={i}
          name="star"
          size={16}
          color="yellow"
          style={i > 0 ? { marginLeft: 0 } : {}}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    marginVertical: 5,
  },
});

export default RatingBarChart;
