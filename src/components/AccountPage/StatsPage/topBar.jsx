import { Text, View } from "react-native";
import ProfilePicture from "../../../functions/ProfilePicture";
import { styles } from "./topBarStyles";

function TopBar({ data }) {
  if (!data) return;

  return (
    <View style={styles.topBar}>
      <ProfilePicture user={data.user} HEIGHT={60} fontSize={35} />

      <View style={styles.datasParent}>
        <View style={[styles.data, styles.firstData]}>
          <Text style={styles.dataText}>{data.total && data.total}</Text>
          <Text style={styles.dataSubtext}>TOTAL RATINGS</Text>
        </View>

        <View style={[styles.data, styles.secondData]}>
          <Text style={styles.dataText}>
            {data.averageWeek && data.averageWeek.toFixed(1)}
          </Text>
          <Text style={styles.dataSubtext}>AVERAGE PER WEEK</Text>
        </View>

        <View style={[styles.data, styles.thirdData]}>
          <Text style={styles.dataText}>
            {data.byYear && data.byYear.countThisYear}
          </Text>
          <Text style={styles.dataSubtext}>THIS YEAR</Text>
        </View>
      </View>
    </View>
  );
}

export default TopBar;
