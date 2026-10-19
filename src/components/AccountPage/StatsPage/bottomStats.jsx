import React from "react";
import { View, Text, Dimensions } from "react-native";
import { BarChart } from "react-native-chart-kit";
import styles from "./statsPageStyles";
import { globalStyles } from "../../../GlobalStyles";

const screenWidth = Dimensions.get("window").width;

const chartConfigByMonth = {
  barPercentage: 0.6,
  backgroundGradientFrom: "transparent",
  backgroundGradientFromOpacity: 0,
  backgroundGradientTo: "transparent",
  backgroundGradientToOpacity: 0,
  fillShadowGradientOpacity: 1,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(128, 128, 128, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  propsForBackgroundLines: {
    stroke: "transparent",
  },
  propsForLabels: {
    fontSize: 12,
  },
};

const chartConfigByWeek = {
  barPercentage: 0.01,
  backgroundGradientFrom: "transparent",
  backgroundGradientFromOpacity: 0,
  backgroundGradientTo: "transparent",
  backgroundGradientToOpacity: 0,
  fillShadowGradientOpacity: 1,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(128, 128, 128, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  propsForBackgroundLines: {
    stroke: "transparent",
  },
  propsForLabels: {
    fontSize: 12,
  },
};

const chartConfigByReleaseYear = {
  barPercentage: 0.1,
  backgroundGradientFrom: "transparent",
  backgroundGradientFromOpacity: 0,
  backgroundGradientTo: "transparent",
  backgroundGradientToOpacity: 0,
  fillShadowGradientOpacity: 1,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(128, 128, 128, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  propsForBackgroundLines: {
    stroke: "transparent",
  },
  propsForLabels: {
    fontSize: 12,
  },
};

function BottomStats({ data }) {
  if (!data) {
    return (
      <View style={{ backgroundColor: globalStyles.backgroundColor }}></View>
    );
  }

  return (
    <>
      {data && data.byMonth && (
        <View>
          <View style={[styles.section, styles.byMonth]}>
            <Text style={styles.title}>By Month</Text>

            <BarChart
              data={{
                labels: data.byMonth.map((m) => m.month.slice(0, 2)),
                datasets: [{ data: data.byMonth.map((m) => m.count) }],
              }}
              width={screenWidth}
              height={180}
              withInnerLines={false}
              withHorizontalLabels={false}
              chartConfig={chartConfigByMonth}
              fromZero
              style={{
                borderRadius: 10,
                marginLeft: -68,
              }}
              showValuesOnTopOfBars
            />
          </View>

          <View style={[styles.section, styles.byMonth]}>
            <Text style={styles.title}>By Week</Text>
            <BarChart
              data={{
                labels: data.byWeek.map((w, i) => `W${i + 1}`),
                datasets: [{ data: data.byWeek.map((w) => w.count) }],
              }}
              width={screenWidth}
              height={180}
              withInnerLines={false}
              withHorizontalLabels={false}
              chartConfig={chartConfigByWeek}
              fromZero
              style={{
                borderRadius: 10,
                marginLeft: -68,
              }}
              showValuesOnTopOfBars
            />
          </View>

          <View style={styles.castCrew}>
            <View style={styles.section}>
              <Text style={styles.title}>Highest Rated Genres</Text>
              {data.mostHighRatedGenres.map((g, idx) => (
                <View
                  key={idx}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginVertical: 3,
                  }}
                >
                  <Text style={{ width: 100, color: "grey" }}>{g.genre}</Text>
                  <View
                    style={{
                      height: 13,
                      borderRadius: 3,
                      backgroundColor: "#56ab2f",
                      width: `${(g.averageRating / 8.1) * 100}%`,
                    }}
                  />
                  <Text style={{ marginLeft: 8, color: "grey" }}>
                    {g.averageRating.toFixed(1)}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.title}>Most Watched Genres</Text>
              {data.mostWGenres.map((g, idx) => {
                const maxBarWidth = 200;
                const maxCount = Math.max(
                  ...data.mostWGenres.map((x) => x.count)
                );
                const barWidth = (g.count / maxCount) * maxBarWidth;

                return (
                  <View
                    key={idx}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      marginVertical: 3,
                    }}
                  >
                    <Text style={{ width: 100, color: "grey" }}>{g.genre}</Text>
                    <View
                      style={{
                        width: barWidth,
                        height: 10,
                        backgroundColor: "#a8e063",
                        borderRadius: 3,
                        marginRight: 8,
                      }}
                    />
                    <Text style={{ color: "grey" }}>{g.count}</Text>
                  </View>
                );
              })}
            </View>
          </View>

          <View style={[styles.section, styles.byMonth, { marginBottom: 20 }]}>
            <Text style={styles.title}>By Release Year</Text>
            <BarChart
              data={{
                labels: data.byReleaseYear.map((y) =>
                  y.year % 10 === 0 ? y.year.toString() : ""
                ),
                datasets: [{ data: data.byReleaseYear.map((y) => y.count) }],
              }}
              width={screenWidth - 30}
              height={200}
              withHorizontalLabels={false}
              chartConfig={{
                ...chartConfigByReleaseYear,
                fillShadowGradient: "#84d8d8",
              }}
              fromZero
              style={{ borderRadius: 8, marginLeft: "-13.7%" }}
            />
          </View>
        </View>
      )}
    </>
  );
}

export default BottomStats;
